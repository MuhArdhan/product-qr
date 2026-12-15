import test from 'node:test'
import assert from 'node:assert/strict'
import qz from 'qz-tray'
import { LAYOUT_KEY, LAYOUT_DEFAULTS, normalizeLayout, loadLayout, saveLayout, resetLayout, buildLayoutZpl, buildLayoutHTML, buildLayoutRawBtCommand, SAMPLE_LABEL_DATA } from '../src/label-layout.js'
import { findLabelPrinters, inspectLabelPrinters, printTestLabel, printLabels } from '../src/qz-tray.js'
import { buildRawBtUrl, rawbtLabelPrinter } from '../src/rawbt-print.js'
import { describeLabelPrinter } from '../src/label-printer-status.js'
import { originalData, originalZpl, originalDoughZpl } from './fixtures/original-zpl.js'

function storage() {
  const values = new Map()
  return { getItem: k => values.get(k) ?? null, setItem: (k, v) => values.set(k, v), removeItem: k => values.delete(k) }
}

test('QZ timeout defaults, clamps, persists and resets without changing label output', () => {
  for (const value of [undefined, null, '', 'abc', Infinity, NaN]) {
    assert.equal(normalizeLayout({ qzTimeout: value }).qzTimeout, 8)
  }
  assert.equal(normalizeLayout({ qzTimeout: 0 }).qzTimeout, 1)
  assert.equal(normalizeLayout({ qzTimeout: 100 }).qzTimeout, 60)
  assert.equal(normalizeLayout({ qzTimeout: 3.6 }).qzTimeout, 4)
  const s = storage()
  s.setItem(LAYOUT_KEY, JSON.stringify({ width: 60 }))
  assert.equal(loadLayout(s).qzTimeout, 8)
  assert.equal(saveLayout({ qzTimeout: 12, width: 60 }, s).qzTimeout, 12)
  assert.equal(loadLayout(s).qzTimeout, 12)
  assert.equal(loadLayout(s).width, 60)
  assert.deepEqual(buildLayoutZpl(originalData, { qzTimeout: 12, font: '0' }), [originalZpl])
  resetLayout(s)
  assert.equal(normalizeLayout(loadLayout(s)).qzTimeout, 8)
})

test('preview and test-print sample is Dough Ropi Butter without a TEST name suffix', () => {
  assert.equal(SAMPLE_LABEL_DATA.item_name, 'Dough Ropi Butter')
  assert.equal(SAMPLE_LABEL_DATA.item_name_prefix, 'Dough')
  assert.equal(SAMPLE_LABEL_DATA.item_name_main, 'Ropi Butter')
  assert.doesNotMatch(SAMPLE_LABEL_DATA.item_name, /test/i)
})

test('default font renders open-top straight-stem 6 (^GFA) only for corner numbers and keeps everything else identical', async () => {
  const s = storage()
  const withAdonan = { ...originalData, adonan_ke: 6, labels: [{ label_number: 8, adonan_ke: 6, qr_value: 'SKU-A-B01-S001' }] }
  const defaultZpl = buildLayoutZpl(withAdonan, loadLayout(s))[0]
  // Top-right sequence (8) and top-left adonan box (6) use bold geometric ^GFA graphics
  // Row 0 of bold '6' is 0380 (straight diagonal top, empty top-right) vs row 0 of bold '8' 3F80 (closed oval top)
  assert.match(defaultZpl, /\^FO374,28\^GFA,36,36,2,3F80/)
  assert.match(defaultZpl, /\^FO13,19\^GB36,36,2\^FS\n\^FO26,28\^GFA,36,36,2,0380/)
  // Everything else (product name, SKU, MFG, EXP) stays identical to classic ^A0N bold
  assert.match(defaultZpl, /\^FO192,32\^A0N,26,26\^FDBread\^FS\n\^FO193,32\^A0N,26,26\^FDBread\^FS/)
  assert.match(defaultZpl, /\^FO192,62\^A0N,21,21\^FDSKU : SKU-A\^FS\n\^FO193,62\^A0N,21,21\^FDSKU : SKU-A\^FS/)
  assert.match(defaultZpl, /\^FO192,86\^A0N,21,21\^FDMFG : 19-10-26\^FS\n\^FO193,86\^A0N,21,21\^FDMFG : 19-10-26\^FS/)
  assert.match(defaultZpl, /\^FO192,110\^A0N,21,21\^FDEXP : 18-11-26\^FS\n\^FO193,110\^A0N,21,21\^FDEXP : 18-11-26\^FS/)

  // Independent cornerFontSize scales both corner numbers while keeping the adonan box at its default 36x36 size
  const biggerCorner = buildLayoutZpl(withAdonan, { cornerFontSize: 10 })[0]
  assert.match(biggerCorner, /\^FO368,28\^GFA,84,84,3,/)
  assert.match(biggerCorner, /\^FO13,19\^GB36,36,2\^FS\n\^FO23,23\^GFA,84,84,3,/)
  assert.match(biggerCorner, /\^FO192,62\^A0N,21,21\^FDSKU : SKU-A\^FS/)

  // DSEG14 Classic option renders bold 14-segment ^GFA digits for corner numbers and keeps body text classic
  const dsegZpl = buildLayoutZpl(withAdonan, { font: 'DSEG14' })[0]
  assert.match(dsegZpl, /\^FO373,28\^GFA,36,36,2,3FC03FC0E070/)
  assert.match(dsegZpl, /\^FO13,19\^GB36,36,2\^FS\n\^FO25,28\^GFA,36,36,2,3FC03FC0E000/)
  assert.match(dsegZpl, /\^FO192,62\^A0N,21,21\^FDSKU : SKU-A\^FS/)
  const dsegHtml = await buildLayoutHTML(withAdonan, { font: 'DSEG14' })
  assert.match(dsegHtml, /'DSEG14 Classic'/)

  // Monospace ZPL D option changes only the corner numbers to bold ^ADN (double-strike)
  const monoZpl = buildLayoutZpl(withAdonan, { font: 'D' })[0]
  assert.match(monoZpl, /\^FO355,28\^ADN,18,10\^FB40,1,0,R\^FD8\^FS\n\^FO356,28\^ADN,18,10\^FB40,1,0,R\^FD8\^FS/)
  assert.match(monoZpl, /\^FO8,28\^ADN,18,10\^FB36,1,0,C\^FD6\^FS\n\^FO9,28\^ADN,18,10\^FB36,1,0,C\^FD6\^FS/)
  assert.match(monoZpl, /\^FO192,62\^A0N,21,21\^FDSKU : SKU-A\^FS/)

  // Legacy font '0' stays byte-identical to original ZPL before save, after save and after reset
  const expected = [originalZpl]
  assert.deepEqual(buildLayoutZpl(originalData, { font: '0' }), expected)
  saveLayout({ ...LAYOUT_DEFAULTS, font: '0' }, s)
  assert.deepEqual(buildLayoutZpl(originalData, loadLayout(s)), expected)
  saveLayout({ ...LAYOUT_DEFAULTS, font: '0', printer: 'Dedicated label printer' }, s)
  assert.deepEqual(buildLayoutZpl(originalData, loadLayout(s)), expected)
  resetLayout(s)
  assert.equal(normalizeLayout(loadLayout(s)).font, 'G')

  // Browser HTML keeps Arial for body text and applies open-top geometric font only to corner numbers (.num / .adonan)
  const defaultHtml = await buildLayoutHTML(withAdonan, {})
  assert.match(defaultHtml, /font-family:Arial,sans-serif/)
  assert.match(defaultHtml, /\.num,\.adonan\{font-family:'Century Gothic',Futura/)
  assert.match(defaultHtml, /class="label-text num"[^>]*>8<\/div>/)
  assert.match(defaultHtml, /class="adonan"[^>]*>6<\/div>/)
  assert.match(defaultHtml, />MFG : 19-10-26<\/div>/)
  const legacyHtml = await buildLayoutHTML(originalData, { font: '0' })
  assert.doesNotMatch(legacyHtml, /\.num,\.adonan/)
})

test('original Dough prefix and double-strike anchors are preserved under legacy font 0', () => {
  const data = { ...originalData, item_name_prefix: 'Dough', item_name_main: 'Chocolate' }
  assert.deepEqual(buildLayoutZpl(data, { ...LAYOUT_DEFAULTS, font: '0' }), [originalDoughZpl])
  const hidden = buildLayoutZpl(data, { font: '0', showSku: false })[0]
  assert.equal(hidden, originalDoughZpl.replace(/^.*\^FDSKU : SKU-A\^FS\n/gm, ''))
})

test('overrides change only the requested legacy layout properties', () => {
  const base = originalZpl
  assert.equal(buildLayoutZpl(originalData, { font: '0', height: 30 })[0], base.replace('^LL160', '^LL240'))
  assert.equal(buildLayoutZpl(originalData, { font: '0', columns: 1 })[0], base.replace('^PW800', '^PW400'))
  assert.equal(buildLayoutZpl(originalData, { font: '0', width: 60 })[0], base.replace('^PW800', '^PW960'))
  const moved = buildLayoutZpl(originalData, { font: '0', margin: 1 })[0]
  assert.match(moved, /\^FO76,40\^BQN,2,4/)
  assert.match(moved, /\^FO200,40\^A0N,26,26/)
  assert.match(moved, /SKU-A-B01-S001/)
})

test('layout persistence is opt-in, roundtrips, handles corruption and reset', () => {
  const s = storage()
  assert.equal(loadLayout(s), null)
  const c = saveLayout({ ...LAYOUT_DEFAULTS, printer: 'LABEL', width: 60, columns: 1 }, s)
  assert.deepEqual(loadLayout(s), c)
  s.setItem(LAYOUT_KEY, '{invalid')
  assert.equal(loadLayout(s), null)
  s.setItem(LAYOUT_KEY, 'null')
  assert.equal(loadLayout(s), null)
  s.setItem(LAYOUT_KEY, '[]')
  assert.equal(loadLayout(s), null)
  saveLayout(c, s)
  // Previously saved custom values are not silently replaced by new defaults.
  saveLayout({ height: 30, margin: 2, fontSize: 7, productFontSize: 10, lineHeight: 1.1 }, s)
  assert.equal(loadLayout(s).height, 30)
  assert.equal(loadLayout(s).fontSize, 7)
  resetLayout(s)
  assert.equal(loadLayout(s), null)
  assert.throws(() => saveLayout(c, { setItem() { throw new Error('Storage blocked') } }), /blocked/)
})

test('normalization limits unsafe settings and defaults come from original ZPL', () => {
  const c = normalizeLayout({ width: -1, height: Infinity, columns: 100, dpi: 999,
    margin: 100, qrSize: 100, align: 'left; color:red', fontSize: '', footer: 'x'.repeat(1000) })
  assert.equal(c.width, 30)
  assert.equal(c.height, 20)
  assert.equal(c.columns, 3)
  assert.equal(c.dpi, 203)
  assert.equal(c.align, 'left')
  assert.equal(c.fontSize, 7.45)
  assert.equal(c.footer.length, 100)
  assert.equal(c.margin, 8)
  assert.equal(LAYOUT_DEFAULTS.margin, 0)
  assert.equal(LAYOUT_DEFAULTS.qrSize, 16)
  assert.deepEqual(normalizeLayout(null), { ...LAYOUT_DEFAULTS })
})

test('configured ZPL uses physical geometry, columns, flags, escaped text and unchanged QR identities', () => {
  const data = { ...SAMPLE_LABEL_DATA, sku: 'SKU^XZ', item_name_prefix: '', item_name_main: 'Name~JS', labels: [1, 2, 3].map(n => ({ qr_value: `SKU_BATCH_S00${n}` })) }
  const jobs = buildLayoutZpl(data, { width: 60, height: 40, columns: 2, gap: 2, dpi: 300, qrSize: 20, showMfg: false, footer: '^XA' })
  assert.equal(jobs.length, 2)
  assert.match(jobs[0], /\^PW1442\n\^LL472/)
  assert.match(jobs[0], /SKU_5FBATCH_5FS001/)
  assert.match(jobs[0], /SKU_5FBATCH_5FS002/)
  assert.match(jobs[1], /SKU_5FBATCH_5FS003/)
  assert.doesNotMatch(jobs[1], /S001|S002/)
  assert.match(jobs[0], /SKU_5EXZ/)
  assert.match(jobs[0], /Name_7EJS/)
  assert.match(jobs[0], /_5EXA/)
  assert.doesNotMatch(jobs[0], /MFG :/)
  assert.match(jobs[0], /EXP :/)
  assert.equal(buildLayoutZpl(data, { columns: 1 }).length, 3)
})

test('adjusting QR changes only its scale, never text position or payload', () => {
  const data = { ...SAMPLE_LABEL_DATA, labels: [{ qr_value: 'SKU-BATCH-S001' }] }
  const original = buildLayoutZpl(data, {})[0]
  const adjusted = buildLayoutZpl(data, { qrSize: 20 })[0]
  assert.match(original, /\^FO68,32\^BQN,2,4\^FDQA,SKU-BATCH-S001/)
  assert.match(adjusted, /\^FO68,32\^BQN,2,5\^FDQA,SKU-BATCH-S001/)
  assert.match(adjusted, /^\^XA\n\^PW800\n\^LL160/)
  assert.match(adjusted, /\^FO192,32\^A0N/)
})

test('specific reprints retain their original label ordinal in ZPL and browser output', async () => {
  const data = {
    ...SAMPLE_LABEL_DATA,
    labels: [
      { label_number: 5, qr_value: 'SKU-BATCH-S005' },
      { label_number: 2, qr_value: 'SKU-BATCH-S002' }
    ]
  }
  const zpl = buildLayoutZpl(data, { columns: 2 })[0]
  assert.match(zpl, /\^FO374,28\^GFA,36,36,2,/)
  assert.match(zpl, /\^FO774,28\^GFA,36,36,2,/)
  const zplD = buildLayoutZpl(data, { columns: 2, font: 'D' })[0]
  assert.match(zplD, /\^FO355,28\^ADN,18,10\^FB40,1,0,R\^FD5\^FS/)
  assert.match(zplD, /\^FO755,28\^ADN,18,10\^FB40,1,0,R\^FD2\^FS/)
  const html = await buildLayoutHTML(data, { columns: 2 })
  assert.match(html, />5<\/div>/)
  assert.match(html, />2<\/div>/)
})

test('adonan ke prints boxed top-left per label, follows QR offsets, absent keeps golden', async () => {
  const data = { ...originalData, adonan_ke: 7, labels: [
    { label_number: 1, adonan_ke: 7, qr_value: 'Q1' }, { label_number: 2, adonan_ke: 12, qr_value: 'Q2' }] }
  const zpl = buildLayoutZpl(data, {})[0]
  assert.match(zpl, /\^FO13,19\^GB36,36,2\^FS\n\^FO26,28\^GFA,36,36,2,/)
  assert.match(zpl, /\^FO413,19\^GB36,36,2\^FS\n\^FO420,28\^GFA,54,54,3,/)
  assert.match(buildLayoutZpl(data, { leftX: 1, leftY: 1 })[0], /\^FO21,27\^GB/)
  // Square and proportional: a bigger font grows the box equally on both sides.
  assert.match(buildLayoutZpl(data, { fontSize: 14.9 })[0], /\^GB72,72,4\^FS\n\^FO\d+,\d+\^GFA,108,108,3,/)
  assert.match(buildLayoutZpl(data, { fontSize: 14.9, font: 'D' })[0], /\^GB72,72,4\^FS\n\^FO\d+,\d+\^ADN,36,20\^FB72,/)
  assert.match(buildLayoutZpl(data, { dpi: 300 })[0], /\^GB54,54,3\^FS/)
  assert.match(buildLayoutZpl({ ...originalData, adonan_ke: 3 }, { font: 'D' })[0], /\^FD3\^FS/, 'falls back to WO-level adonan')
  assert.deepEqual(buildLayoutZpl({ ...originalData, adonan_ke: null }, { font: '0' }), [originalZpl])
  const html = await buildLayoutHTML(data, {})
  assert.match(html, /class="adonan" style="left:1\.62\d*mm[^>]*border:[^>]*><\/div><div class="adonan" style="left:1\.62\d*mm[^>]*>7<\/div>/)
  assert.match(html, /class="adonan"[^>]*>12<\/div>/)
})

test('left QR and right text offsets are independent and preserve the default golden', () => {
  const left = buildLayoutZpl(originalData, { font: '0', leftX: 1, leftY: -1 })[0]
  assert.equal(left, originalZpl.replace('^FO68,32^BQN', '^FO76,24^BQN'))
  const right = buildLayoutZpl(originalData, { font: '0', rightX: 1, rightY: 1 })[0]
  const expected = originalZpl.replace(/\^FO(\d+),(\d+)\^A0N/g, (_match, x, y) => `^FO${Number(x) + 8},${Number(y) + 8}^A0N`)
  assert.equal(right, expected)
  const negative = buildLayoutZpl(originalData, { leftX: -50, leftY: -50, rightX: -50, rightY: -50 })[0]
  assert.match(negative, /\^FO0,0\^BQN/)
  assert.doesNotMatch(negative, /\^FO-/)
})

test('right content supports width, product wrapping, prefix size/visibility and single strike', () => {
  const wrapped = buildLayoutZpl(originalData, { font: '0', textWidth: 20, nameLines: 2 })[0]
  assert.match(wrapped, /\^FO192,32\^A0N,26,26\^FB160,2,0,L\^FDBread/)
  assert.match(wrapped, /\^FO192,88\^A0N,21,21/)
  const data = { ...originalData, item_name_prefix: 'Dough', item_name_main: 'Chocolate' }
  assert.equal(buildLayoutZpl(data, { font: '0', showPrefix: false })[0], originalDoughZpl.replace(/^.*\^FDDough\^FS\n/gm, ''))
  const prefix = buildLayoutZpl(data, { font: '0', prefixFontSize: 8 })[0]
  assert.match(prefix, /\^FO192,32\^A0N,23,23\^FDDough/)
  assert.match(prefix, /\^FO355,28\^A0N,18,18/)
  const thin = buildLayoutZpl(originalData, { font: '0', bold: false })[0]
  assert.doesNotMatch(thin, /\^FO193,|\^FO356,/)
  assert.match(thin, /\^FO192,32\^A0N,26,26\^FDBread/)
  assert.match(thin, /\^FO68,32\^BQN,2,4/)
})

test('side settings are normalized, saved and restored without discarding older overrides', () => {
  const s = storage()
  const saved = saveLayout({ leftX: 1.5, leftY: -1, rightX: 2, rightY: 3, textWidth: 20,
    nameLines: 2, prefixFontSize: 8, cornerFontSize: 10, showPrefix: false, bold: false, font: 'D' }, s)
  assert.deepEqual(loadLayout(s), saved)
  const invalid = normalizeLayout({ leftX: Infinity, leftY: -999, rightX: 999, rightY: '',
    nameLines: 99, textWidth: '<script>', prefixFontSize: -1, cornerFontSize: 99, font: 'X' })
  assert.equal(invalid.leftX, 0)
  assert.equal(invalid.leftY, -50)
  assert.equal(invalid.rightX, 50)
  assert.equal(invalid.rightY, 0)
  assert.equal(invalid.textWidth, 0)
  assert.equal(invalid.nameLines, 4)
  assert.equal(invalid.prefixFontSize, 0)
  assert.equal(invalid.cornerFontSize, 24)
  assert.equal(invalid.font, 'G')
  resetLayout(s)
  assert.deepEqual(buildLayoutZpl(originalData, { ...loadLayout(s), font: '0' }), [originalZpl])
})

test('HTML reflects the same independent side positions and right-side styles', async () => {
  const html = await buildLayoutHTML(originalData, { leftX: 1, leftY: -1, rightX: 1, rightY: 1, textWidth: 20, nameLines: 2, bold: false })
  assert.match(html, /class="qr" style="left:9\.509/)
  assert.match(html, /class="label-text" style="left:25\.024/)
  assert.match(html, /font-weight:400;white-space:normal/)
  assert.match(html, /max-height:/)
  assert.match(html, /size:100mm 20mm/)
})

test('HTML preview/browser renderer shares geometry, flags and escapes all free text', async () => {
  const html = await buildLayoutHTML({ ...SAMPLE_LABEL_DATA, item_name_prefix: '', item_name_main: '<script>alert(1)</script>' }, {
    width: 60, height: 40, gap: 2, columns: 2, showExp: false, footer: '<img onerror=alert(1)>'
  })
  assert.match(html, /size:122mm 40mm/)
  assert.match(html, /&lt;script&gt;/)
  assert.match(html, /&lt;img onerror=/)
  assert.doesNotMatch(html, /<script|<img|EXP :/)
  assert.match(html, /<svg/)
  assert.match(html, /MFG :/)
})

test('test print uses selected printer and synthetic identity without fetching/issuing serials', async () => {
  const saved = { cert: qz.security.setCertificatePromise, sign: qz.security.setSignaturePromise,
    algo: qz.security.setSignatureAlgorithm, active: qz.websocket.isActive,
    config: qz.configs.create, print: qz.print, fetch: globalThis.fetch }
  let printed
  try {
    qz.security.setCertificatePromise = () => {}
    qz.security.setSignaturePromise = () => {}
    qz.security.setSignatureAlgorithm = () => {}
    qz.websocket.isActive = () => true
    qz.configs.create = (printer, options) => { assert.equal(printer, 'LABEL'); return options }
    qz.print = async (config, jobs) => { printed = jobs }
    globalThis.fetch = () => { throw new Error('Test print must not call issuance endpoint') }
    assert.equal(await printTestLabel({ printer: 'LABEL' }), 'LABEL')
    assert.equal(printed.length, 1)
    assert.match(printed[0], /TEST-NOT-A-PRODUCTION-SERIAL/)
  } finally {
    qz.security.setCertificatePromise = saved.cert
    qz.security.setSignaturePromise = saved.sign
    qz.security.setSignatureAlgorithm = saved.algo
    qz.websocket.isActive = saved.active
    qz.configs.create = saved.config
    qz.print = saved.print
    globalThis.fetch = saved.fetch
  }
})

test('printer discovery and TEST signing use WO-independent authenticated endpoints', async () => {
  const saved = { cert: qz.security.setCertificatePromise, sign: qz.security.setSignaturePromise,
    algo: qz.security.setSignatureAlgorithm, active: qz.websocket.isActive,
    find: qz.printers.find, default: qz.printers.getDefault, fetch: globalThis.fetch, window: globalThis.window }
  let certificate, signature
  const calls = []
  try {
    qz.security.setCertificatePromise = fn => { certificate = fn }
    qz.security.setSignaturePromise = fn => { signature = fn }
    qz.security.setSignatureAlgorithm = () => {}
    qz.websocket.isActive = () => true
    qz.printers.find = async () => ['LABEL']
    qz.printers.getDefault = async () => 'LABEL'
    globalThis.window = { csrf_token: 'test-token' }
    globalThis.fetch = async (url, options) => {
      calls.push({ url, options })
      return { ok: true, json: async () => ({ message: url.endsWith('layout_certificate') ? 'CERT' : 'SIGNED' }) }
    }
    assert.deepEqual(await findLabelPrinters(), ['LABEL'])
    assert.deepEqual(await inspectLabelPrinters(), { printers: ['LABEL'], defaultPrinter: 'LABEL' })
    assert.equal(await certificate(), 'CERT')
    assert.equal(await signature('a'.repeat(64)), 'SIGNED')
    assert.equal(calls[0].url, '/api/method/product_qr.wo_labels.qz_signing.layout_certificate')
    assert.equal(calls[1].url, '/api/method/product_qr.wo_labels.qz_signing.layout_sign')
    assert.deepEqual(JSON.parse(calls[1].options.body), { request: 'a'.repeat(64) })
    assert.equal(calls[1].options.headers['X-Frappe-CSRF-Token'], 'test-token')
    assert.ok(calls.every(call => !call.url.includes('work_order') && !call.url.includes('get_label_data')))
    qz.printers.getDefault = async () => { throw new Error('No default printer') }
    assert.deepEqual(await inspectLabelPrinters(), { printers: ['LABEL'], defaultPrinter: '' })
    qz.printers.find = async () => { throw new Error('Discovery failed') }
    await assert.rejects(inspectLabelPrinters(), /Discovery failed/)
  } finally {
    qz.security.setCertificatePromise = saved.cert
    qz.security.setSignaturePromise = saved.sign
    qz.security.setSignatureAlgorithm = saved.algo
    qz.websocket.isActive = saved.active
    qz.printers.find = saved.find
    qz.printers.getDefault = saved.default
    globalThis.fetch = saved.fetch
    globalThis.window = saved.window
  }
})

test('printer destination displays detected/default names without claiming hardware connectivity', () => {
  const data = { printers: ['ZDesigner ZD230', 'Office Printer'], defaultPrinter: 'ZDesigner ZD230', loaded: true }
  assert.deepEqual(describeLabelPrinter(data), {
    name: 'ZDesigner ZD230', detail: 'Terdeteksi oleh QZ Tray. Status fisik online/offline belum diperiksa.'
  })
  assert.equal(describeLabelPrinter({ ...data, selected: 'Office Printer' }).name, 'Office Printer')
  assert.match(describeLabelPrinter({ ...data, selected: 'Old Printer' }).detail, /Belum terdeteksi/)
  assert.match(describeLabelPrinter({ selected: 'Saved Printer' }).detail, /belum diverifikasi/)
  assert.equal(describeLabelPrinter().name, 'Belum diketahui')
  assert.match(describeLabelPrinter({ loaded: true }).detail, /default sistem belum tersedia/)
  assert.equal(describeLabelPrinter({ lastPrinted: 'Previous custom printer' }).name, 'Belum diketahui')
  assert.match(describeLabelPrinter({ defaultPrinter: 'Zebra', lastPrinted: 'Zebra' }).detail, /TEST terakhir/)
})

test('production print consumes saved layout without changing WO/extra request', async () => {
  const saved = { cert: qz.security.setCertificatePromise, sign: qz.security.setSignaturePromise,
    algo: qz.security.setSignatureAlgorithm, active: qz.websocket.isActive,
    config: qz.configs.create, print: qz.print, fetch: globalThis.fetch,
    storage: globalThis.localStorage, window: globalThis.window }
  const s = storage()
  let printed
  try {
    saveLayout({ printer: 'LABEL', columns: 1, height: 40 }, s)
    globalThis.localStorage = s
    globalThis.window = { csrf_token: 'token' }
    qz.security.setCertificatePromise = () => {}
    qz.security.setSignaturePromise = () => {}
    qz.security.setSignatureAlgorithm = () => {}
    qz.websocket.isActive = () => true
    qz.configs.create = printer => { assert.equal(printer, 'LABEL'); return {} }
    qz.print = async (config, jobs) => { printed = jobs }
    globalThis.fetch = async (url, options) => {
      assert.match(url, /labels.get_label_data$/)
      assert.deepEqual(JSON.parse(options.body), { name: 'WO-1', extra: 2 })
      return { ok: true, json: async () => ({ message: SAMPLE_LABEL_DATA }) }
    }
    await printLabels('WO-1', 2)
    assert.match(printed[0], /\^LL320/)
    assert.match(printed[0], /TEST-NOT-A-PRODUCTION-SERIAL/)
    saveLayout({ ...LAYOUT_DEFAULTS, font: '0', printer: 'LABEL' }, s)
    globalThis.fetch = async () => ({ ok: true, json: async () => ({ message: originalData }) })
    await printLabels('WO-1', 2)
    assert.deepEqual(printed, [originalZpl], 'Saving legacy font 0 defaults must keep legacy ZPL output')
  } finally {
    qz.security.setCertificatePromise = saved.cert
    qz.security.setSignaturePromise = saved.sign
    qz.security.setSignatureAlgorithm = saved.algo
    qz.websocket.isActive = saved.active
    qz.configs.create = saved.config
    qz.print = saved.print
    globalThis.fetch = saved.fetch
    globalThis.localStorage = saved.storage
    globalThis.window = saved.window
  }
})

test('RawBT Android method builds ZPL/TSPL/CPCL/EPL2/ESC-POS commands and prints without QZ Tray', async () => {
  const s = storage()
  assert.equal(normalizeLayout({ printMethod: 'bad', rawbtLang: 'bad' }).printMethod, 'qz')
  assert.equal(normalizeLayout({ printMethod: 'bad', rawbtLang: 'bad' }).rawbtLang, 'zpl')
  const savedCfg = saveLayout({ printMethod: 'rawbt', rawbtLang: 'tspl' }, s)
  assert.equal(loadLayout(s).printMethod, 'rawbt')
  assert.equal(loadLayout(s).rawbtLang, 'tspl')
  assert.deepEqual(savedCfg.printMethod, 'rawbt')

  const data = { ...SAMPLE_LABEL_DATA, adonan_ke: 6, labels: [{ label_number: 8, adonan_ke: 6, qr_value: 'WO-QR-001' }] }
  const zplCmd = buildLayoutRawBtCommand(data, { printMethod: 'rawbt', rawbtLang: 'zpl' })
  assert.match(zplCmd, /^\^XA\n[\s\S]*WO-QR-001[\s\S]*\^XZ$/)
  const tsplBytes = buildLayoutRawBtCommand(data, { printMethod: 'rawbt', rawbtLang: 'tspl' })
  assert.ok(tsplBytes instanceof Uint8Array)
  const tsplLatin = Array.from(tsplBytes, b => String.fromCharCode(b)).join('')
  assert.match(tsplLatin, /^SIZE 100 mm,20 mm\r\n[\s\S]*QRCODE[\s\S]*WO-QR-001[\s\S]*PRINT 1,1\r\n$/)
  // Body text uses TSPL2 scalable Font "0" (CG Triumvirate Bold Condensed) at 6/7/9 pt:
  // prefix & product stay crisp 2-pass horizontal bold; SKU/MFG/EXP reinforce vertically so 7pt stays visibly bold.
  assert.doesNotMatch(tsplLatin, /DENSITY 8/)
  assert.match(tsplLatin, /TEXT 192,32,"0",0,6,6,"Dough"\r\nTEXT 193,32,"0",0,6,6,"Dough"\r\n/)
  assert.doesNotMatch(tsplLatin, /TEXT 192,33,"0"/)
  assert.match(tsplLatin, /TEXT 192,52,"0",0,9,9,"Ropi Butter"\r\nTEXT 193,52,"0",0,9,9,"Ropi Butter"\r\n/)
  assert.doesNotMatch(tsplLatin, /TEXT 192,53,"0"/)
  assert.match(tsplLatin, /TEXT 192,80,"0",0,7,7,"SKU : SKU-TEST"\r\nTEXT 193,80,"0",0,7,7,"SKU : SKU-TEST"\r\nTEXT 192,81,"0",0,7,7,"SKU : SKU-TEST"\r\n/)
  // Default font 'G' renders corner numbers via TSPL BITMAP (0=black, 1=white) at matching ZPL coordinates
  assert.match(tsplLatin, /BOX 13,19,49,55,2\r\nBITMAP 26,28,2,18,0,/)
  assert.match(tsplLatin, /BITMAP 374,28,2,18,0,/)
  // Verify TSPL inverted bit polarity on row 0 of bold '6' (ZPL 0x03 0x80 -> TSPL 0xFC 0x7F)
  const adonanBmpIdx = tsplLatin.indexOf('BITMAP 26,28,2,18,0,') + 'BITMAP 26,28,2,18,0,'.length
  assert.equal(tsplBytes[adonanBmpIdx], 0xfc)
  assert.equal(tsplBytes[adonanBmpIdx + 1], 0x7f)
  // Legacy font '0' in TSPL uses Font "0" for corner numbers too (no BITMAP)
  const tsplLegacy = Array.from(buildLayoutRawBtCommand(data, { printMethod: 'rawbt', rawbtLang: 'tspl', font: '0' }), b => String.fromCharCode(b)).join('')
  assert.doesNotMatch(tsplLegacy, /BITMAP /)
  assert.match(tsplLegacy, /TEXT \d+,28,"0",0,6,6,"8"\r\n/)
  const cpclCmd = buildLayoutRawBtCommand(data, { printMethod: 'rawbt', rawbtLang: 'cpcl' })
  assert.match(cpclCmd, /^! 0 200 200 160 1\r\nPW 800\r\n[\s\S]*WO-QR-001[\s\S]*PRINT\r\n$/)
  const eplCmd = buildLayoutRawBtCommand(data, { printMethod: 'rawbt', rawbtLang: 'epl2' })
  assert.match(eplCmd, /^\r\nN\r\nq800\r\nQ160,\d+\r\n[\s\S]*WO-QR-001[\s\S]*P1\r\n$/)
  const escPosBytes = buildLayoutRawBtCommand(data, { printMethod: 'rawbt', rawbtLang: 'escpos' })
  assert.ok(escPosBytes instanceof Uint8Array && escPosBytes[0] === 0x1b && escPosBytes[1] === 0x40)

  const url = buildRawBtUrl(tsplBytes)
  assert.match(url, /^intent:base64,[A-Za-z0-9+/=]+#Intent;scheme=rawbt;package=ru\.a402d\.rawbtprinter;end;$/)
  const binUrl = buildRawBtUrl(escPosBytes)
  assert.match(binUrl, /^intent:base64,[A-Za-z0-9+/=]+#Intent;scheme=rawbt;package=ru\.a402d\.rawbtprinter;end;$/)

  const prev = { print: rawbtLabelPrinter.print, storage: globalThis.localStorage, fetch: globalThis.fetch, window: globalThis.window, qzActive: qz.websocket.isActive }
  const calls = []
  try {
    rawbtLabelPrinter.print = async (payload, layout) => { calls.push({ payload, layout }); return { rawbtPrint: true } }
    qz.websocket.isActive = () => { throw new Error('QZ must not be touched in RawBT mode') }
    globalThis.localStorage = s
    globalThis.window = { csrf_token: 'tok' }
    globalThis.fetch = async () => ({ ok: true, json: async () => ({ message: data }) })

    assert.equal(await printTestLabel({ printMethod: 'rawbt', rawbtLang: 'escpos' }), 'RawBT Android')
    assert.equal(calls.length, 1)
    assert.equal(calls[0].layout.rawbtLang, 'escpos')

    const res = await printLabels('WO-RAWBT', 0)
    assert.deepEqual(res, { rawbtPrint: true })
    assert.equal(calls.length, 2)
    assert.equal(calls[1].payload.labels[0].qr_value, 'WO-QR-001')
  } finally {
    rawbtLabelPrinter.print = prev.print
    globalThis.localStorage = prev.storage
    globalThis.fetch = prev.fetch
    globalThis.window = prev.window
    qz.websocket.isActive = prev.qzActive
  }
})
