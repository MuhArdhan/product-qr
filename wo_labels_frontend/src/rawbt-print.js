import { buildLayoutRawBtCommand, normalizeLayout } from './label-layout.js'

export function encodeBytesBase64(bytes) {
  let binary = ''
  const chunk = 0x8000
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk))
  }
  return btoa(binary)
}

export function encodeUtf8Base64(text) {
  return encodeBytesBase64(new TextEncoder().encode(String(text ?? '')))
}

export function buildRawBtUrl(rawCommand) {
  let b64 = ''
  if (rawCommand instanceof Uint8Array) {
    if (!rawCommand.length) throw new Error('Data cetak RawBT kosong.')
    b64 = encodeBytesBase64(rawCommand)
  } else {
    const str = String(rawCommand ?? '')
    if (!str.trim()) throw new Error('Data cetak RawBT kosong.')
    b64 = encodeUtf8Base64(str)
  }
  return `intent:base64,${b64}#Intent;scheme=rawbt;package=ru.a402d.rawbtprinter;end;`
}

export const rawbtLabelPrinter = {
  async print(data, layout) {
    const normalized = normalizeLayout(layout)
    const command = buildLayoutRawBtCommand(data, normalized)
    const url = buildRawBtUrl(command)
    if (typeof document !== 'undefined' && document.body) {
      const link = document.createElement('a')
      link.href = url
      link.style.display = 'none'
      document.body.appendChild(link)
      try {
        link.click()
      } finally {
        link.remove()
      }
    } else if (typeof window !== 'undefined' && window.location) {
      window.location.href = url
    }
    return { rawbtPrint: true, lang: normalized.rawbtLang, url }
  }
}
