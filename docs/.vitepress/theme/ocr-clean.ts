/** The OpenCV steps that help Tesseract, written again for a preview in the page. Formulas follow OpenCV's own. */
export type Settings = { scale: number; blur: boolean; method: 'otsu' | 'adaptive' | 'none'; block: number; c: number; invert: boolean; psm: number }
export type Gray = { w: number; h: number; data: Uint8Array }

export function toGray(rgba: Uint8ClampedArray, w: number, h: number): Gray {
  const data = new Uint8Array(w * h)
  for (let i = 0, p = 0; i < data.length; i++, p += 4) data[i] = (rgba[p] * 4899 + rgba[p + 1] * 9617 + rgba[p + 2] * 1868 + 8192) >> 14
  return { w, h, data }
}

/** Enlarging makes a speck larger too, so the window grows with it. */
export const speckSize = (scale: number) => (scale > 1 ? 5 : 3)

/** cv2.medianBlur, with the border pixels repeated. A running histogram keeps large images quick. */
export function median({ w, h, data }: Gray, size: number): Gray {
  const out = new Uint8Array(data.length)
  const r = size >> 1
  const half = (size * size) >> 1
  const count = new Uint16Array(256)
  const rows = new Array<number>(size)
  for (let y = 0; y < h; y++) {
    for (let i = 0; i < size; i++) rows[i] = Math.min(h - 1, Math.max(0, y + i - r)) * w
    count.fill(0)
    for (let x = -r; x <= r; x++) for (const row of rows) count[data[row + Math.min(w - 1, Math.max(0, x))]]++
    let mid = 0
    let below = 0
    for (let x = 0; x < w; x++) {
      if (x) {
        const gone = Math.max(0, x - r - 1)
        const come = Math.min(w - 1, x + r)
        for (const row of rows) {
          const old = data[row + gone]
          const now = data[row + come]
          count[old]--
          if (old < mid) below--
          count[now]++
          if (now < mid) below++
        }
      }
      while (below > half) below -= count[--mid]
      while (below + count[mid] <= half) below += count[mid++]
      out[y * w + x] = mid
    }
  }
  return { w, h, data: out }
}

/** The value that separates dark from light best for the whole image. */
export function otsu({ data }: Gray) {
  const count = new Array<number>(256).fill(0)
  for (const value of data) count[value]++
  let sum = 0
  for (let i = 0; i < 256; i++) sum += i * count[i]
  let low = 0
  let lowSum = 0
  let best = 0
  let found = 0
  for (let i = 0; i < 256; i++) {
    low += count[i]
    const high = data.length - low
    if (!low) continue
    if (!high) break
    lowSum += i * count[i]
    const gap = lowSum / low - (sum - lowSum) / high
    const score = low * high * gap * gap
    if (score > best) { best = score; found = i }
  }
  return found
}

const threshold = ({ w, h, data }: Gray, at: number): Gray => ({ w, h, data: data.map((value) => (value > at ? 255 : 0)) })

/** ADAPTIVE_THRESH_MEAN_C: each pixel is compared with the mean of the block around it. */
export function adaptive({ w, h, data }: Gray, block: number, c: number): Gray {
  const r = block >> 1
  const pw = w + 2 * r
  const ph = h + 2 * r
  const sums = new Float64Array((pw + 1) * (ph + 1))
  for (let y = 0; y < ph; y++) {
    const row = Math.min(h - 1, Math.max(0, y - r)) * w
    let line = 0
    for (let x = 0; x < pw; x++) {
      line += data[row + Math.min(w - 1, Math.max(0, x - r))]
      sums[(y + 1) * (pw + 1) + x + 1] = sums[y * (pw + 1) + x + 1] + line
    }
  }
  const out = new Uint8Array(data.length)
  const side = pw + 1
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const mean = Math.round((sums[(y + block) * side + x + block] - sums[y * side + x + block] - sums[(y + block) * side + x] + sums[y * side + x]) / (block * block))
      out[y * w + x] = data[y * w + x] > mean - Math.ceil(c) ? 255 : 0
    }
  }
  return { w, h, data: out }
}

export function clean(gray: Gray, s: Settings) {
  let img = s.blur ? median(gray, speckSize(s.scale)) : gray
  let level = 0
  if (s.method === 'otsu') { level = otsu(img); img = threshold(img, level) }
  if (s.method === 'adaptive') img = adaptive(img, s.block, s.c)
  if (s.invert) img = { ...img, data: img.data.map((value) => 255 - value) }
  let sum = 0
  for (const value of img.data) sum += value
  return { img, level, light: sum / img.data.length }
}

export function python(s: Settings) {
  const lines = ['import cv2', 'import pytesseract', '', 'img = cv2.imread("image.png", cv2.IMREAD_GRAYSCALE)', 'if img is None:', '    raise SystemExit("image.png was not found or is not an image")', '']
  if (s.scale > 1) lines.push(`img = cv2.resize(img, None, fx=${s.scale}, fy=${s.scale}, interpolation=cv2.INTER_CUBIC)`)
  if (s.blur) lines.push(`img = cv2.medianBlur(img, ${speckSize(s.scale)})`)
  if (s.method === 'otsu') lines.push('_, img = cv2.threshold(img, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)')
  if (s.method === 'adaptive') lines.push('img = cv2.adaptiveThreshold(', '    img, 255, cv2.ADAPTIVE_THRESH_MEAN_C, cv2.THRESH_BINARY,', `    blockSize=${s.block}, C=${s.c},`, ')')
  if (s.invert) lines.push('img = cv2.bitwise_not(img)')
  if (lines[lines.length - 1]) lines.push('')
  lines.push(`text = pytesseract.image_to_string(img, lang="eng", config="--psm ${s.psm}")`, 'print(text)')
  return lines.join('\n')
}

export const PSM: [number, string][] = [[3, 'A whole page'], [6, 'One block of text'], [7, 'One line'], [8, 'One word'], [11, 'Scattered words']]
