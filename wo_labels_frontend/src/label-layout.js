import QRCode from 'qrcode'

export const LAYOUT_KEY = 'product_qr:wo_label_layout:v1'
export const LAYOUT_PRINT_METHODS = Object.freeze([
  { value: 'qz', label: 'QZ Tray' },
  { value: 'rawbt', label: 'RawBT Android' },
  { value: 'browser', label: 'Browser Print' }
])
export const LAYOUT_RAWBT_LANGS = Object.freeze([
  { value: 'zpl', label: 'ZPL' },
  { value: 'tspl', label: 'TSPL' },
  { value: 'cpcl', label: 'CPCL' },
  { value: 'epl2', label: 'EPL2' },
  { value: 'escpos', label: 'ESC/POS' }
])
export const LAYOUT_FONTS = Object.freeze([
  { value: 'G', label: 'Angka 6 Lurus — Geometris' },
  { value: 'DSEG14', label: 'DSEG14 Classic' },
  { value: 'D', label: 'Monospace — ZPL D' },
  { value: '0', label: 'Zebra Klasik — ZPL 0' }
])
export const LAYOUT_DEFAULTS = Object.freeze({
  // Default ZPL: 400 dots/column, 160 dots high at 203 DPI; QR ^BQN,2,4.
  // Only top-left (adonan) and top-right (sequence) numbers use open-top geometric digits (^GFA)
  // with a straight stem on 6 (no downward hook) so 6 and 8 never look alike.
  printMethod: 'qz', rawbtLang: 'zpl',
  printer: '', width: 50, height: 20, columns: 2, gap: 0, dpi: 203,
  margin: 0, qrSize: 16, fontSize: 7.45, productFontSize: 9.22, lineHeight: 1,
  align: 'left', font: 'G', showSku: true, showMfg: true, showExp: true, showSequence: true, footer: '',
  leftX: 0, leftY: 0, rightX: 0, rightY: 0, textWidth: 0, prefixFontSize: 0, cornerFontSize: 0,
  nameLines: 1, showPrefix: true, bold: true, qzTimeout: 8
})
export const LAYOUT_NUMBERS = [
  { key: 'qzTimeout', label: 'Timeout koneksi QZ (detik)', min: 1, max: 60, step: 1 },
  { key: 'width', label: 'Lebar label (mm)', min: 30, max: 120, step: 0.5 },
  { key: 'height', label: 'Tinggi label (mm)', min: 20, max: 150, step: 0.5 },
  { key: 'columns', label: 'Jumlah kolom', min: 1, max: 3, step: 1 },
  { key: 'gap', label: 'Jarak antarkolom (mm)', min: 0, max: 10, step: 0.5 },
  { key: 'dpi', label: 'Resolusi printer (DPI)', min: 203, max: 600, step: 1 },
  { key: 'margin', label: 'Margin tambahan (mm)', min: 0, max: 8, step: 0.5 },
  { key: 'qrSize', label: 'Ukuran QR acuan (mm)', min: 10, max: 30, step: 0.5 },
  { key: 'fontSize', label: 'Ukuran teks (pt)', min: 6, max: 18, step: 0.01 },
  { key: 'productFontSize', label: 'Ukuran nama produk (pt)', min: 8, max: 30, step: 0.01 },
  { key: 'lineHeight', label: 'Spasi baris', min: 1, max: 2, step: 0.1 },
  { key: 'leftX', label: 'Geser QR horizontal (mm)', min: -50, max: 50, step: 0.1 },
  { key: 'leftY', label: 'Geser QR vertikal (mm)', min: -50, max: 50, step: 0.1 },
  { key: 'rightX', label: 'Geser teks horizontal (mm)', min: -50, max: 50, step: 0.1 },
  { key: 'rightY', label: 'Geser teks vertikal (mm)', min: -50, max: 50, step: 0.1 },
  { key: 'textWidth', label: 'Lebar area teks (mm; 0 = otomatis)', min: 0, max: 120, step: 0.5 },
  { key: 'prefixFontSize', label: 'Ukuran prefix (pt; 0 = otomatis)', min: 0, max: 18, step: 0.01 },
  { key: 'cornerFontSize', label: 'Ukuran nomor pojok (pt; 0 = otomatis)', min: 0, max: 24, step: 0.5 },
  { key: 'nameLines', label: 'Maksimal baris nama produk', min: 1, max: 4, step: 1 }
]

export function normalizeLayout(raw = {}) {
  raw = raw && typeof raw === 'object' ? raw : {}
  const c = { ...LAYOUT_DEFAULTS }
  for (const f of LAYOUT_NUMBERS) {
    const n = Number(raw[f.key])
    if (raw[f.key] !== '' && raw[f.key] != null && Number.isFinite(n)) {
      c[f.key] = Math.min(f.max, Math.max(f.min, n))
    }
  }
  c.columns = Math.round(c.columns)
  c.nameLines = Math.round(c.nameLines)
  c.qzTimeout = Math.round(c.qzTimeout)
  c.dpi = [203, 300, 600].includes(Number(raw.dpi)) ? Number(raw.dpi) : 203
  c.align = ['left', 'center', 'right'].includes(raw.align) ? raw.align : 'left'
  c.font = ['G', 'DSEG14', 'D', '0'].includes(raw.font) ? raw.font : LAYOUT_DEFAULTS.font
  c.printMethod = ['qz', 'rawbt', 'browser'].includes(raw.printMethod) ? raw.printMethod : LAYOUT_DEFAULTS.printMethod
  c.rawbtLang = ['zpl', 'tspl', 'cpcl', 'epl2', 'escpos'].includes(raw.rawbtLang) ? raw.rawbtLang : LAYOUT_DEFAULTS.rawbtLang
  for (const key of ['showSku', 'showMfg', 'showExp', 'showSequence', 'showPrefix', 'bold']) {
    if (raw[key] != null) c[key] = raw[key] === true || raw[key] === 1
  }
  c.printer = String(raw.printer || '').slice(0, 200)
  c.footer = String(raw.footer || '').slice(0, 100)
  return c
}

export function loadLayout(storage = globalThis.localStorage) {
  try {
    const raw = storage?.getItem(LAYOUT_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? normalizeLayout(parsed) : null
  } catch { return null }
}

export function saveLayout(raw, storage = globalThis.localStorage) {
  const c = normalizeLayout(raw)
  if (!storage) throw new Error('Penyimpanan browser tidak tersedia.')
  storage.setItem(LAYOUT_KEY, JSON.stringify(c))
  return c
}

export function resetLayout(storage = globalThis.localStorage) {
  if (!storage) throw new Error('Penyimpanan browser tidak tersedia.')
  storage.removeItem(LAYOUT_KEY)
}

const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
const zpl = value => String(value ?? '').replace(/[_^~\\]/g, c => ({ _: '_5F', '^': '_5E', '~': '_7E', '\\': '_5C' })[c])
const date = value => value ? String(value).slice(0, 10).split('-').reverse().map((v, i) => i === 2 ? v.slice(-2) : v).join('-') : '-'
const dots = (mm, c) => Math.round(mm * c.dpi / 25.4)

export const SAMPLE_LABEL_DATA = Object.freeze({
  sku: 'SKU-TEST', item_name: 'Dough Ropi Butter', item_name_prefix: 'Dough', item_name_main: 'Ropi Butter', manufacturing_date: '2026-10-20',
  expiry_date: '2026-11-20', label_count: 1, adonan_ke: 1,
  labels: [{ label_number: 1, adonan_ke: 1, qr_value: 'TEST-NOT-A-PRODUCTION-SERIAL', serial_no: 'TEST' }]
})

function geometry(c) {
  const scale = c.dpi / 203
  const unit = n => Math.round(n * scale)
  const shift = dots(c.margin, c)
  const size = Math.round(c.fontSize * c.dpi / 72)
  const productSize = Math.round(c.productFontSize * c.dpi / 72)
  return {
    unit, shift, size, productSize,
    column: dots(c.width, c), gap: dots(c.gap, c), height: dots(c.height, c),
    qrX: Math.max(0, unit(68) + shift + dots(c.leftX, c)), qrY: Math.max(0, unit(32) + shift + dots(c.leftY, c)),
    qrScale: Math.min(10, Math.max(2, Math.round(4 * c.qrSize / LAYOUT_DEFAULTS.qrSize * scale))),
    textX: Math.max(0, unit(192) + shift + dots(c.rightX, c)),
    textY: Math.max(0, unit(32) + shift + dots(c.rightY, c)),
    sequenceX: Math.max(0, unit(355) + shift + dots(c.rightX, c)),
    sequenceY: Math.max(0, unit(28) + shift + dots(c.rightY, c)),
    fontRatio: size / 21, productRatio: productSize / 26
  }
}

function cornerDotSize(c, g) {
  return c.cornerFontSize > 0
    ? Math.max(8, Math.round(c.cornerFontSize * c.dpi / 72))
    : Math.round(18 * g.fontRatio)
}

function labelText(data, seq, c, g) {
  const parts = []
  const smallSize = Math.round(18 * g.fontRatio)
  const cornerSize = cornerDotSize(c, g)
  const baseSeqW = g.unit(40)
  const seqWidth = c.cornerFontSize > 0 ? Math.max(baseSeqW, Math.round(cornerSize * 2.6)) : baseSeqW
  const seqX = Math.max(0, g.sequenceX + baseSeqW - seqWidth)
  if (c.showSequence) parts.push({ x: seqX, y: g.sequenceY, size: cornerSize, width: seqWidth, text: String(seq), sequence: true, lines: 1 })
  let y = g.textY
  const add = (text, size, lines = 1, extra = {}) => parts.push({ x: g.textX, y, size, text, lines, ...extra })
  if (data.item_name_prefix) {
    const prefixSize = c.prefixFontSize > 0 ? Math.round(c.prefixFontSize * c.dpi / 72) : smallSize
    if (c.showPrefix) add(data.item_name_prefix, prefixSize)
    y += Math.round(20 * prefixSize / 18 * c.lineHeight)
    add(data.item_name_main || '', g.productSize, c.nameLines, { isProduct: true })
    y += Math.round((28 * g.productRatio + g.productSize * (c.nameLines - 1)) * c.lineHeight)
  } else {
    add(data.item_name_main || data.item_name || '', g.productSize, c.nameLines, { isProduct: true })
    y += Math.round((30 * g.productRatio + g.productSize * (c.nameLines - 1)) * c.lineHeight)
  }
  // Hide a field without moving other original anchors.
  for (const [enabled, value] of [[c.showSku, `SKU : ${data.sku}`], [c.showMfg, `MFG : ${date(data.manufacturing_date)}`], [c.showExp, `EXP : ${date(data.expiry_date)}`]]) {
    if (enabled) add(value, g.size)
    y += Math.round(24 * g.fontRatio * c.lineHeight)
  }
  if (c.footer) add(c.footer, g.size)
  return parts
}

// Boxed "adonan ke" mirrors the top-right sequence in the free area left of the
// QR, and follows the left (QR) offsets. Absent value => nothing printed.
function adonanBox(value, c, g) {
  if (value == null || value === '') return null
  const baseSize = Math.round(18 * g.fontRatio)
  const size = cornerDotSize(c, g)
  // Keep the box at its default size; cornerFontSize only scales the number inside it.
  const side = Math.round(baseSize * 2)
  const border = Math.max(1, Math.round(baseSize / 9))
  const framePad = Math.round((side - baseSize) / 2)
  const innerSize = Math.min(size, Math.max(8, side - border * 2 - g.unit(2)))
  const pad = Math.round((side - innerSize) / 2)
  // Box stays anchored to the default row (y=19 at 203 DPI default).
  const x = Math.max(0, g.unit(8) + g.shift + dots(c.leftX, c))
  return {
    // Only the frame sits 5 dots right of the legacy ZPL font anchor.
    x, boxX: x + g.unit(5), y: Math.max(0, g.unit(28) - framePad + g.shift + dots(c.leftY, c)),
    w: side, h: side, border, size: innerSize, pad, text: String(value)
  }
}

const field = value => {
  const text = String(value ?? '')
  const escaped = zpl(text)
  // Keep ordinary historical output byte-identical, but escape control syntax
  // (including '_' in QR identities) with ^FH when it is actually needed.
  return `${escaped === text ? '' : '^FH_'}^FD${escaped}^FS\n`
}

function textWidth(c, g) {
  const available = Math.max(1, g.column - g.textX - g.shift)
  return c.textWidth > 0 ? Math.max(1, Math.min(available, dots(c.textWidth, c))) : available
}

// Crisp 10x18 geometric bitmap digits: '6' has a straight diagonal top stem
// with no downward hook, keeping 6 and 8 unmistakably distinct on 203+ DPI heads.
const OPEN_TOP_DIGITS = Object.freeze({
  0: ['..######..', '.########.', '##......##', '##......##', '##......##', '##......##', '##......##', '##......##', '##......##', '##......##', '##......##', '##......##', '##......##', '##......##', '##......##', '##......##', '.########.', '..######..'],
  1: ['....###...', '...####...', '..#####...', '.###.##...', '.##..##...', '.....##...', '.....##...', '.....##...', '.....##...', '.....##...', '.....##...', '.....##...', '.....##...', '.....##...', '.....##...', '.....##...', '.########.', '.########.'],
  2: ['.#######..', '#########.', '##.....##.', '##.....##.', '.......##.', '.......##.', '......##..', '.....##...', '....##....', '...##.....', '..##......', '.##.......', '##........', '##........', '##........', '##........', '#########.', '#########.',],
  3: ['.#######..', '#########.', '##.....##.', '.......##.', '.......##.', '.......##.', '......##..', '...#####..', '...#####..', '......##..', '.......##.', '.......##.', '.......##.', '.......##.', '##.....##.', '##.....##.', '#########.', '.#######..'],
  4: ['.....###..', '....####..', '...##.##..', '..##..##..', '.##...##..', '##....##..', '##....##..', '##....##..', '##....##..', '##....##..', '##########', '##########', '......##..', '......##..', '......##..', '......##..', '......##..', '......##..'],
  5: ['#########.', '#########.', '##........', '##........', '##........', '##........', '########..', '#########.', '.......##.', '.......##.', '.......##.', '.......##.', '.......##.', '.......##.', '##.....##.', '##.....##.', '#########.', '.#######..'],
  6: ['......##..', '.....##...', '....##....', '...##.....', '..##......', '.##.......', '.##.......', '.#######..', '#########.', '##.....##.', '##.....##.', '##.....##.', '##.....##.', '##.....##.', '##.....##.', '##.....##.', '.#######..', '..#####...'],
  7: ['#########.', '#########.', '.......##.', '......##..', '......##..', '.....##...', '.....##...', '....##....', '....##....', '...##.....', '...##.....', '..##......', '..##......', '..##......', '..##......', '..##......', '..##......', '..##......'],
  8: ['..######..', '.########.', '##......##', '##......##', '##......##', '##......##', '.########.', '..######..', '.########.', '##......##', '##......##', '##......##', '##......##', '##......##', '##......##', '##......##', '.########.', '..######..'],
  9: ['..#####...', '.#######..', '##.....##.', '##.....##.', '##.....##.', '##.....##.', '##.....##.', '##.....##.', '.########.', '..#######.', '......##..', '.....##...', '....##....', '...##.....', '..##......', '.##.......', '.##.......', '.##.......']
})

// Authentic 11x18 DSEG14 Classic 14-segment digits: beveled corners, split middle bar,
// slashed 0, and flat open-top 6 (upper-right segment completely off).
const DSEG14_DIGITS = Object.freeze({
  0: ['..#######..', '..#######..', '##.......##', '##.....#.##', '##....##.##', '##....#..##', '##...##..##', '##...#...##', '...........', '...........', '##...#...##', '##..##...##', '##..#....##', '##.##....##', '##.#.....##', '##.......##', '..#######..', '..#######..'],
  1: ['...........', '....##.....', '....##.....', '....##.....', '....##.....', '....##.....', '....##.....', '....##.....', '...........', '...........', '....##.....', '....##.....', '....##.....', '....##.....', '....##.....', '....##.....', '....##.....', '...........'],
  2: ['..#######..', '..#######..', '.........##', '.........##', '.........##', '.........##', '.........##', '.........##', '..###.###..', '..###.###..', '##.........', '##.........', '##.........', '##.........', '##.........', '##.........', '..#######..', '..#######..'],
  3: ['..#######..', '..#######..', '.........##', '.........##', '.........##', '.........##', '.........##', '.........##', '..###.###..', '..###.###..', '.........##', '.........##', '.........##', '.........##', '.........##', '.........##', '..#######..', '..#######..'],
  4: ['...........', '...........', '##.......##', '##.......##', '##.......##', '##.......##', '##.......##', '##.......##', '..###.###..', '..###.###..', '.........##', '.........##', '.........##', '.........##', '.........##', '.........##', '...........', '...........'],
  5: ['..#######..', '..#######..', '##.........', '##.........', '##.........', '##.........', '##.........', '##.........', '..###.###..', '..###.###..', '.........##', '.........##', '.........##', '.........##', '.........##', '.........##', '..#######..', '..#######..'],
  6: ['..#######..', '..#######..', '##.........', '##.........', '##.........', '##.........', '##.........', '##.........', '..###.###..', '..###.###..', '##.......##', '##.......##', '##.......##', '##.......##', '##.......##', '##.......##', '..#######..', '..#######..'],
  7: ['..#######..', '..#######..', '.........##', '.........##', '.........##', '.........##', '.........##', '.........##', '...........', '...........', '.........##', '.........##', '.........##', '.........##', '.........##', '.........##', '...........', '...........'],
  8: ['..#######..', '..#######..', '##.......##', '##.......##', '##.......##', '##.......##', '##.......##', '##.......##', '..###.###..', '..###.###..', '##.......##', '##.......##', '##.......##', '##.......##', '##.......##', '##.......##', '..#######..', '..#######..'],
  9: ['..#######..', '..#######..', '##.......##', '##.......##', '##.......##', '##.......##', '##.......##', '##.......##', '..###.###..', '..###.###..', '.........##', '.........##', '.........##', '.........##', '.........##', '.........##', '..#######..', '..#######..']
})

function renderBitmapDigits(text, targetH, maxW, font, bold = true, boldShift = 1) {
  const chars = String(text ?? '')
  if (!/^[0-9]+$/.test(chars)) return null
  const table = font === 'DSEG14' ? DSEG14_DIGITS : OPEN_TOP_DIGITS
  const srcW = table[0][0].length
  const srcH = table[0].length
  const h = Math.max(12, Math.round(targetH))
  const extraBold = bold ? Math.max(1, boldShift) : 0
  const gap = chars.length > 1 ? Math.max(1, Math.round(2 * h / srcH)) : 0
  const naturalW = Math.max(6, Math.round(srcW * h / srcH))
  const availW = maxW > 0 ? Math.max(6, maxW - extraBold) : 0
  const glyphW = availW > 0
    ? Math.min(naturalW, Math.max(5, Math.floor((availW - gap * (chars.length - 1)) / chars.length)))
    : naturalW
  const baseWidth = glyphW * chars.length + gap * (chars.length - 1)
  const width = baseWidth + extraBold
  const bytesPerRow = Math.ceil(width / 8)
  const bytes = new Uint8Array(bytesPerRow * h)
  const stride = glyphW + gap
  const pixelOn = (x, srcY) => {
    if (x < 0 || x >= baseWidth) return false
    const ci = Math.floor(x / stride)
    const gx = x - ci * stride
    if (ci >= chars.length || gx >= glyphW) return false
    const srcX = Math.min(srcW - 1, Math.floor(gx * srcW / glyphW))
    return table[chars[ci]][srcY][srcX] === '#'
  }
  for (let y = 0; y < h; y++) {
    const srcY = Math.min(srcH - 1, Math.floor(y * srcH / h))
    for (let b = 0; b < bytesPerRow; b++) {
      let byte = 0
      for (let bit = 0; bit < 8; bit++) {
        const x = b * 8 + bit
        if (x >= width) continue
        if (pixelOn(x, srcY) || (extraBold > 0 && pixelOn(x - extraBold, srcY))) {
          byte |= 1 << (7 - bit)
        }
      }
      bytes[y * bytesPerRow + b] = byte
    }
  }
  return { width, height: h, bytesPerRow, bytes }
}

function renderBitmapDigitsGfa(text, targetH, maxW, font, bold = true, boldShift = 1) {
  const bitmap = renderBitmapDigits(text, targetH, maxW, font, bold, boldShift)
  if (!bitmap) return null
  let hex = ''
  for (let i = 0; i < bitmap.bytes.length; i++) {
    hex += bitmap.bytes[i].toString(16).padStart(2, '0').toUpperCase()
  }
  return {
    width: bitmap.width,
    height: bitmap.height,
    gfa: `^GFA,${bitmap.bytes.length},${bitmap.bytes.length},${bitmap.bytesPerRow},${hex}^FS\n`
  }
}

function zplDigitFont(size, text, maxW, font) {
  if (font === '0') return { cmd: `^A0N,${size},${size}`, height: size }
  const len = String(text ?? '').length
  if (size >= 34) {
    const m = Math.max(2, Math.round(size / 18))
    if (len * 12 * m <= maxW) return { cmd: `^ADN,${18 * m},${10 * m}`, height: 18 * m }
  }
  if (size >= 26 && len * 16 <= maxW) {
    return { cmd: '^AFN,26,13', height: 26 }
  }
  return { cmd: '^ADN,18,10', height: 18 }
}

function htmlDigitFontFamily(font) {
  if (font === 'DSEG14') return "'DSEG14 Classic','DSEG14Classic','Century Gothic',monospace"
  if (font === 'D') return "'DejaVu Sans Mono',Consolas,'Liberation Mono','Courier New',monospace"
  return "'Century Gothic',Futura,'URW Gothic','Avant Garde',sans-serif"
}

export function buildLayoutZpl(data, raw) {
  const c = normalizeLayout(raw)
  const g = geometry(c)
  const jobs = []
  const isGraphicDigitFont = c.font === 'G' || c.font === 'DSEG14'
  const drawClassic = (x, y, size, fb, value) => {
    const strike = dx => `^FO${dx},${y}^A0N,${size},${size}${fb}${field(value)}`
    return strike(x) + (c.bold ? strike(x + g.unit(1)) : '')
  }
  const text = (part, offset) => {
    const maxW = part.sequence ? (part.width || g.unit(40)) : textWidth(c, g)
    const useBlock = c.textWidth > 0 || part.lines > 1 || c.align !== 'left'
    const fb = part.sequence ? `^FB${maxW},1,0,R` : !useBlock ? '' : `^FB${maxW},${part.lines},0,${{ left: 'L', center: 'C', right: 'R' }[c.align]}`
    if (part.sequence && isGraphicDigitFont) {
      const rightPad = g.unit(10)
      const graphic = renderBitmapDigitsGfa(part.text, part.size, Math.max(10, maxW - rightPad), c.font, c.bold, g.unit(1))
      if (graphic) {
        // Match ^FB right-side bearing so graphic digits never hug the physical right edge.
        const gx = Math.max(offset, offset + part.x + maxW - rightPad - graphic.width)
        return `^FO${gx},${part.y}${graphic.gfa}`
      }
    }
    if (c.font !== '0' && part.sequence) {
      const df = zplDigitFont(part.size, part.text, maxW, c.font)
      const draw = dx => `^FO${dx},${part.y}${df.cmd}${fb}${field(part.text)}`
      return draw(offset + part.x) + (c.bold ? draw(offset + part.x + g.unit(1)) : '')
    }
    return drawClassic(offset + part.x, part.y, part.size, fb, part.text)
  }
  for (let start = 0; start < data.labels.length; start += c.columns) {
    // Round the original 400-dot column first: 2 columns must be exactly 800,
    // not 799 (rounding 100mm in one conversion at 203 DPI).
    let job = `^XA\n^PW${g.column * c.columns + g.gap * (c.columns - 1)}\n^LL${g.height}\n`
    for (let col = 0; col < c.columns && start + col < data.labels.length; col++) {
      const label = data.labels[start + col]
      const offset = col * (g.column + g.gap)
      const parts = labelText(data, label.label_number ?? start + col + 1, c, g)
      if (parts[0]?.sequence) job += text(parts.shift(), offset)
      const box = adonanBox(label.adonan_ke ?? data.adonan_ke, c, g)
      if (box) {
        const frame = `^FO${offset + box.boxX},${box.y}^GB${box.w},${box.h},${box.border}^FS\n`
        const innerMaxW = Math.max(8, box.w - box.border * 2 - g.unit(4))
        const graphic = isGraphicDigitFont ? renderBitmapDigitsGfa(box.text, box.size, innerMaxW, c.font, c.bold, g.unit(1)) : null
        if (graphic) {
          const gx = offset + box.boxX + Math.round((box.w - graphic.width) / 2)
          const gy = box.y + Math.round((box.h - graphic.height) / 2)
          job += frame + `^FO${gx},${gy}${graphic.gfa}`
        } else {
          const x = offset + box.x
          const df = zplDigitFont(box.size, box.text, box.w, c.font)
          const draw = dx => `^FO${dx},${box.y + box.pad}${df.cmd}^FB${box.w},1,0,C${field(box.text)}`
          job += frame + draw(x) + (c.bold ? draw(x + g.unit(1)) : '')
        }
      }
      job += `^FO${offset + g.qrX},${g.qrY}^BQN,2,${g.qrScale}${field(`QA,${label.qr_value}`)}`
      for (const part of parts) job += text(part, offset)
    }
    jobs.push(job + '^XZ\n')
  }
  return jobs
}

export async function buildLayoutHTML(data, raw) {
  const c = normalizeLayout(raw)
  const g = geometry(c)
  const mm = n => n * 25.4 / c.dpi
  const digitFont = htmlDigitFontFamily(c.font)
  const digitCss = c.font === '0' ? '' : `.num,.adonan{font-family:${digitFont};font-variant-numeric:tabular-nums slashed-zero;font-weight:${c.bold ? 700 : 400}}`
  const rows = []
  for (let start = 0; start < data.labels.length; start += c.columns) {
    const labels = await Promise.all(data.labels.slice(start, start + c.columns).map(async (label, col) => {
      const qrOptions = { errorCorrectionLevel: 'Q', margin: 0 }
      const qr = await QRCode.toString(label.qr_value, { ...qrOptions, type: 'svg' })
      const qrWidth = QRCode.create(label.qr_value, qrOptions).modules.size * g.qrScale
      const text = labelText(data, label.label_number ?? start + col + 1, c, g).map(part => {
        const width = part.sequence ? (part.width || g.unit(40)) : textWidth(c, g)
        const wraps = part.lines > 1
        const bounded = wraps || (!part.sequence && c.textWidth > 0)
        const cls = part.sequence && c.font !== '0' ? 'label-text num' : 'label-text'
        const weight = c.bold ? 700 : 400
        return `<div class="${cls}" style="left:${mm(part.x)}mm;top:${mm(part.y)}mm;font-size:${mm(part.size)}mm;width:${mm(width)}mm;text-align:${part.sequence ? 'right' : c.align};font-weight:${weight};white-space:${wraps ? 'normal' : 'nowrap'};${bounded ? `overflow-wrap:anywhere;max-height:${mm(part.size * part.lines)}mm;overflow:hidden;` : ''}">${escapeHtml(part.text)}</div>`
      }).join('')
      const box = adonanBox(label.adonan_ke ?? data.adonan_ke, c, g)
      const boxPos = left => `left:${mm(left)}mm;top:${mm(box.y)}mm;width:${mm(box.w)}mm;height:${mm(box.h)}mm`
      const boxHtml = box ? `<div class="adonan" style="${boxPos(box.boxX)};border:${mm(box.border)}mm solid #000"></div><div class="adonan" style="${boxPos(c.font === 'G' || c.font === 'DSEG14' ? box.boxX : box.x)};font-size:${mm(box.size)}mm;font-weight:${c.bold ? 700 : 400}">${escapeHtml(box.text)}</div>` : ''
      return `<article>${boxHtml}<div class="qr" style="left:${mm(g.qrX)}mm;top:${mm(g.qrY)}mm;width:${mm(qrWidth)}mm;height:${mm(qrWidth)}mm">${qr}</div>${text}</article>`
    }))
    rows.push(`<section>${labels.join('')}</section>`)
  }
  const paper = c.width * c.columns + c.gap * (c.columns - 1)
  return `<!doctype html><html lang="id"><head><meta charset="utf-8"><style>
    @page{size:${paper}mm ${c.height}mm;margin:0}*{box-sizing:border-box}html,body{margin:0;padding:0;font-family:Arial,sans-serif;color:#000}
    section{width:${paper}mm;height:${c.height}mm;display:flex;gap:${c.gap}mm;break-after:page;page-break-after:always}section:last-child{break-after:auto;page-break-after:auto}
    article{width:${c.width}mm;height:${c.height}mm;position:relative;overflow:hidden;flex-shrink:0;background:white}
    .qr,.label-text,.adonan{position:absolute}.adonan{display:flex;align-items:center;justify-content:center;font-family:Arial,sans-serif;line-height:1}.qr svg{width:100%;height:100%;display:block}.label-text{font-family:Arial,sans-serif;font-weight:700;line-height:1;white-space:nowrap}${digitCss}
    @media screen{body{background:#eee}section{margin-bottom:4px}}
    </style></head><body>${rows.join('')}</body></html>`
}

const tsplEsc = value => String(value ?? '').replace(/[\r\n]+/g, ' ').replace(/"/g, '\\["]')
const cpclClean = value => String(value ?? '').replace(/[\r\n]+/g, ' ').trim()
const eplEsc = value => String(value ?? '').replace(/[\r\n]+/g, ' ').replace(/["\\]/g, ' ')

export function buildLayoutTspl(data, raw) {
  const c = normalizeLayout(raw)
  const g = geometry(c)
  const isGraphicDigitFont = c.font === 'G' || c.font === 'DSEG14'
  const totalWMm = Number((c.width * c.columns + c.gap * Math.max(0, c.columns - 1)).toFixed(2))
  const out = []
  const pushAscii = str => {
    const clean = String(str ?? '').replace(/[^\x20-\x7e\r\n]/g, ' ')
    for (let i = 0; i < clean.length; i++) out.push(clean.charCodeAt(i))
  }
  const pushLine = line => pushAscii(`${line}\r\n`)
  const pushBitmap = (x, y, graphic) => {
    pushAscii(`BITMAP ${x},${y},${graphic.bytesPerRow},${graphic.height},0,`)
    // TSPL2 BITMAP uses 0 = black dot, 1 = white background (inverse of ZPL ^GFA).
    for (let i = 0; i < graphic.bytes.length; i++) out.push((~graphic.bytes[i]) & 0xff)
    pushAscii('\r\n')
  }
  // Round dot height to TSPL2 Font "0" points: default 18/21/26 dots -> 6/7/9 pt at 203 DPI.
  const toPt = dotSize => Math.max(5, Math.round(dotSize * 72 / c.dpi))
  const pushTsplFont0 = (x, y, pt, text, heavy = false) => {
    const escaped = tsplEsc(text)
    const step = g.unit(1)
    pushLine(`TEXT ${x},${y},"0",0,${pt},${pt},"${escaped}"`)
    if (c.bold) {
      pushLine(`TEXT ${x + step},${y},"0",0,${pt},${pt},"${escaped}"`)
      if (heavy) pushLine(`TEXT ${x},${y + step},"0",0,${pt},${pt},"${escaped}"`)
    }
  }
  const pushTsplMono = (x, y, dotSize, text) => {
    const escaped = tsplEsc(text)
    const step = g.unit(1)
    const font = dotSize >= 26 ? '3' : '2'
    pushLine(`TEXT ${x},${y},"${font}",0,1,1,"${escaped}"`)
    if (c.bold) pushLine(`TEXT ${x + step},${y},"${font}",0,1,1,"${escaped}"`)
  }

  for (let start = 0; start < data.labels.length; start += c.columns) {
    pushLine(`SIZE ${totalWMm} mm,${c.height} mm`)
    pushLine('GAP 2 mm,0 mm')
    pushLine('DIRECTION 1')
    pushLine('CLS')
    for (let col = 0; col < c.columns && start + col < data.labels.length; col++) {
      const label = data.labels[start + col]
      const offset = col * (g.column + g.gap)
      const parts = labelText(data, label.label_number ?? start + col + 1, c, g)
      const box = adonanBox(label.adonan_ke ?? data.adonan_ke, c, g)
      if (box) {
        const bx = offset + box.boxX
        pushLine(`BOX ${bx},${box.y},${bx + box.w},${box.y + box.h},${box.border}`)
        const innerMaxW = Math.max(8, box.w - box.border * 2 - g.unit(4))
        const graphic = isGraphicDigitFont ? renderBitmapDigits(box.text, box.size, innerMaxW, c.font, c.bold, g.unit(1)) : null
        if (graphic) {
          const gx = bx + Math.round((box.w - graphic.width) / 2)
          const gy = box.y + Math.round((box.h - graphic.height) / 2)
          pushBitmap(gx, gy, graphic)
        } else if (c.font === '0') {
          const pt = toPt(box.size)
          const estW = Math.round(String(box.text).length * box.size * 0.55)
          const tx = bx + Math.max(box.border + 2, Math.round((box.w - estW) / 2))
          const ty = box.y + Math.max(box.border + 2, Math.round((box.h - box.size) / 2))
          pushTsplFont0(tx, ty, pt, box.text)
        } else {
          const charW = box.size >= 26 ? 16 : 12
          const charH = box.size >= 26 ? 24 : 20
          const tx = bx + Math.max(box.border + 2, Math.round((box.w - String(box.text).length * charW) / 2))
          const ty = box.y + Math.max(box.border + 2, Math.round((box.h - charH) / 2))
          pushTsplMono(tx, ty, box.size, box.text)
        }
      }
      pushLine(`QRCODE ${offset + g.qrX},${g.qrY},Q,${Math.max(2, g.qrScale)},A,0,M2,S7,"${tsplEsc(label.qr_value)}"`)
      for (const part of parts) {
        if (part.sequence) {
          const maxW = part.width || g.unit(40)
          const rightPad = g.unit(10)
          const graphic = isGraphicDigitFont
            ? renderBitmapDigits(part.text, part.size, Math.max(10, maxW - rightPad), c.font, c.bold, g.unit(1))
            : null
          if (graphic) {
            const gx = Math.max(offset, offset + part.x + maxW - rightPad - graphic.width)
            pushBitmap(gx, part.y, graphic)
          } else if (c.font === '0') {
            const pt = toPt(part.size)
            const estW = Math.round(String(part.text).length * part.size * 0.55)
            const px = Math.max(offset, offset + part.x + maxW - rightPad - estW)
            pushTsplFont0(px, part.y, pt, part.text)
          } else {
            const charW = part.size >= 26 ? 16 : 12
            const px = Math.max(offset, offset + part.x + maxW - rightPad - String(part.text).length * charW)
            pushTsplMono(px, part.y, part.size, part.text)
          }
        } else {
          const pt = toPt(part.size)
          // Body lines (SKU/MFG/EXP/footer at ~7pt) have thin horizontal bars in TSPL Font "0";
          // reinforce vertically while keeping prefix (~6pt) and product name (~9pt) crisp.
          const heavy = !part.isProduct && part.size >= g.size
          pushTsplFont0(offset + part.x, part.y, pt, part.text, heavy)
        }
      }
    }
    pushLine('PRINT 1,1')
  }
  return new Uint8Array(out)
}

export function buildLayoutCpcl(data, raw) {
  const c = normalizeLayout(raw)
  const g = geometry(c)
  const cpclDpi = c.dpi === 300 ? 300 : 200
  const totalW = g.column * c.columns + g.gap * Math.max(0, c.columns - 1)
  const out = []
  for (let start = 0; start < data.labels.length; start += c.columns) {
    const lines = [`! 0 ${cpclDpi} ${cpclDpi} ${g.height} 1`, `PW ${totalW}`]
    for (let col = 0; col < c.columns && start + col < data.labels.length; col++) {
      const label = data.labels[start + col]
      const offset = col * (g.column + g.gap)
      const parts = labelText(data, label.label_number ?? start + col + 1, c, g)
      const box = adonanBox(label.adonan_ke ?? data.adonan_ke, c, g)
      if (box) {
        const bx = offset + box.boxX
        lines.push(`BOX ${bx} ${box.y} ${bx + box.w} ${box.y + box.h} ${box.border}`)
        lines.push(`T 7 0 ${bx + Math.max(4, Math.round((box.w - String(box.text).length * 12) / 2))} ${box.y + Math.max(4, Math.round((box.h - 20) / 2))} ${cpclClean(box.text)}`)
      }
      lines.push(`B QR ${offset + g.qrX} ${g.qrY} M 2 U ${Math.max(2, g.qrScale)}`)
      lines.push(`QA,${cpclClean(label.qr_value)}`)
      lines.push('ENDQR')
      for (const part of parts) {
        const px = part.sequence ? Math.max(offset, offset + part.x + (part.width || g.unit(40)) - String(part.text).length * 12) : offset + part.x
        lines.push(`T ${part.isProduct ? '7 0' : '0 2'} ${px} ${part.y} ${cpclClean(part.text)}`)
      }
    }
    lines.push('FORM', 'PRINT')
    out.push(lines.join('\r\n') + '\r\n')
  }
  return out.join('')
}

export function buildLayoutEpl2(data, raw) {
  const c = normalizeLayout(raw)
  const g = geometry(c)
  const totalW = g.column * c.columns + g.gap * Math.max(0, c.columns - 1)
  const gapDots = Math.round(2 * c.dpi / 25.4)
  const out = []
  for (let start = 0; start < data.labels.length; start += c.columns) {
    const lines = ['', 'N', `q${totalW}`, `Q${g.height},${gapDots}`, 'D8']
    for (let col = 0; col < c.columns && start + col < data.labels.length; col++) {
      const label = data.labels[start + col]
      const offset = col * (g.column + g.gap)
      const parts = labelText(data, label.label_number ?? start + col + 1, c, g)
      const box = adonanBox(label.adonan_ke ?? data.adonan_ke, c, g)
      if (box) {
        const bx = offset + box.boxX
        lines.push(`X${bx},${box.y},${box.border},${bx + box.w},${box.y + box.h}`)
        lines.push(`A${bx + Math.max(4, Math.round((box.w - String(box.text).length * 10) / 2))},${box.y + Math.max(4, Math.round((box.h - 18) / 2))},0,3,1,1,N,"${eplEsc(box.text)}"`)
      }
      lines.push(`b${offset + g.qrX},${g.qrY},Q,m2,s${Math.max(2, g.qrScale)},"${eplEsc(label.qr_value)}"`)
      for (const part of parts) {
        const px = part.sequence ? Math.max(offset, offset + part.x + (part.width || g.unit(40)) - String(part.text).length * 10) : offset + part.x
        lines.push(`A${px},${part.y},0,${part.isProduct ? 3 : 2},1,1,N,"${eplEsc(part.text)}"`)
      }
    }
    lines.push('P1')
    out.push(lines.join('\r\n') + '\r\n')
  }
  return out.join('')
}

export function buildLayoutEscPos(data, raw) {
  const c = normalizeLayout(raw)
  const out = []
  const pushBytes = (...vals) => vals.forEach(v => out.push(v & 0xff))
  const pushAscii = str => {
    const clean = String(str ?? '').replace(/[^\x20-\x7e]/g, ' ')
    for (let i = 0; i < clean.length; i++) out.push(clean.charCodeAt(i))
  }
  pushBytes(0x1b, 0x40) // ESC @ init
  for (let i = 0; i < data.labels.length; i++) {
    const label = data.labels[i]
    const seq = label.label_number ?? i + 1
    const adonan = label.adonan_ke ?? data.adonan_ke
    const title = [data.item_name_prefix, data.item_name_main || data.item_name].filter(Boolean).join(' ').slice(0, 32)
    pushBytes(0x1b, 0x61, 0x01) // Center
    pushBytes(0x1b, 0x45, 0x01) // Bold on
    const header = [adonan != null && adonan !== '' ? `[${adonan}]` : '', c.showSequence ? `#${seq}` : ''].filter(Boolean).join('   ')
    if (header) { pushAscii(header); pushBytes(0x0a) }
    if (title) { pushAscii(title); pushBytes(0x0a) }
    pushBytes(0x1b, 0x45, 0x00) // Bold off
    const qrVal = String(label.qr_value || '').replace(/[^\x20-\x7e]/g, '')
    if (qrVal) {
      const qrLen = qrVal.length + 3
      pushBytes(0x1d, 0x28, 0x6b, 0x04, 0x00, 0x31, 0x41, 0x32, 0x00) // QR Model 2
      pushBytes(0x1d, 0x28, 0x6b, 0x03, 0x00, 0x31, 0x43, 0x06) // Module size 6
      pushBytes(0x1d, 0x28, 0x6b, 0x03, 0x00, 0x31, 0x45, 0x32) // EC level Q
      pushBytes(0x1d, 0x28, 0x6b, qrLen & 0xff, (qrLen >> 8) & 0xff, 0x31, 0x50, 0x30)
      pushAscii(qrVal)
      pushBytes(0x1d, 0x28, 0x6b, 0x03, 0x00, 0x31, 0x51, 0x30) // Print QR
      pushBytes(0x0a)
    }
    if (c.showSku && data.sku) { pushAscii(`SKU : ${data.sku}`); pushBytes(0x0a) }
    if (c.showMfg) { pushAscii(`MFG : ${date(data.manufacturing_date)}`); pushBytes(0x0a) }
    if (c.showExp) { pushAscii(`EXP : ${date(data.expiry_date)}`); pushBytes(0x0a) }
    if (c.footer) { pushAscii(c.footer); pushBytes(0x0a) }
    pushAscii('------------------------'); pushBytes(0x0a)
  }
  pushBytes(0x0a, 0x0a, 0x0a)
  return new Uint8Array(out)
}

export function buildLayoutRawBtCommand(data, raw) {
  const c = normalizeLayout(raw)
  if (c.rawbtLang === 'escpos') return buildLayoutEscPos(data, c)
  if (c.rawbtLang === 'tspl') return buildLayoutTspl(data, c)
  if (c.rawbtLang === 'cpcl') return buildLayoutCpcl(data, c)
  if (c.rawbtLang === 'epl2') return buildLayoutEpl2(data, c)
  // Trim trailing newline after ^XZ so ZPL label printers via RawBT never interpret it as an extra feed.
  return buildLayoutZpl(data, c).join('').trim()
}
