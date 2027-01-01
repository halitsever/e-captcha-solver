export const KINDS = {
  letters: { name: 'Small letters', set: 'abcdefghjkmnrstuvyz' },
  mixed: { name: 'Letters and digits', set: 'ABCDEFGHJKMNPRSTUVWXYZ23456789' },
  digits: { name: 'Digits', set: '0123456789' },
} as const
export type Kind = keyof typeof KINDS

/** Lines and grain are per image, turn is in degrees and step is how much of its own width a letter moves the next one. */
export const LEVELS = [
  { name: 'Easy', lines: 0, grain: 0, turn: 4, step: 1.05, pale: 0 },
  { name: 'Normal', lines: 2, grain: 14, turn: 9, step: 0.84, pale: 0.35 },
  { name: 'Hard', lines: 4, grain: 34, turn: 16, step: 0.8, pale: 0.35 },
]

const between = (low: number, high: number) => low + Math.random() * (high - low)

export function newCode(kind: Kind, length = 5): string {
  const { set } = KINDS[kind]
  return Array.from({ length }, () => set[Math.floor(Math.random() * set.length)]).join('')
}

/** Draws in the style of this repository's gen_synthetic.py: a grey gradient, turned letters that overlap, lines and grain. */
export function draw(canvas: HTMLCanvasElement, code: string, level: number) {
  const { lines, grain, turn, step, pale } = LEVELS[level]
  const { width: w, height: h } = canvas
  const g = canvas.getContext('2d', { willReadFrequently: true })!
  const back = g.createLinearGradient(0, 0, w, 0)
  back.addColorStop(0, '#fafafa')
  back.addColorStop(1, '#868686')
  g.fillStyle = back
  g.fillRect(0, 0, w, h)
  const size = h * 0.74
  g.font = `bold ${size}px Arial, Helvetica, sans-serif`
  g.textBaseline = 'middle'
  const widths = [...code].map((c) => g.measureText(c).width)
  const total = widths.reduce((sum, one, i) => sum + one * (i < widths.length - 1 ? step : 1), 0)
  // Six wide letters would not fit, so all of them shrink together.
  const fit = Math.min(1, (w - 32) / total)
  let x = (w - total * fit) / 2
  for (const [i, letter] of [...code].entries()) {
    const shade = Math.random() < pale ? between(90, 130) : between(15, 70)
    g.save()
    g.translate(x + (widths[i] * fit) / 2, h / 2 + between(-4, 4))
    g.rotate((between(-turn, turn) * Math.PI) / 180)
    g.scale(fit, fit)
    g.fillStyle = `rgb(${shade} ${shade} ${shade})`
    g.fillText(letter, -widths[i] / 2, 0)
    g.restore()
    x += widths[i] * fit * step
  }
  for (let i = 0; i < lines; i++) {
    const shade = between(40, 120)
    g.strokeStyle = `rgb(${shade} ${shade} ${shade})`
    g.lineWidth = between(2, 4)
    g.beginPath()
    g.moveTo(-4, between(0, h))
    g.lineTo(w + 4, between(0, h))
    g.stroke()
  }
  if (!grain) return
  const image = g.getImageData(0, 0, w, h)
  for (let i = 0; i < image.data.length; i += 4) {
    const add = between(-grain, grain)
    for (let c = 0; c < 3; c++) image.data[i + c] += add
  }
  g.putImageData(image, 0, 0)
}

/** Case does not count, as on most sites with this kind of image. */
export function verdict(code: string, typed: string): { right: boolean; text: string } {
  const answer = typed.replace(/\s/g, '')
  if (answer.toLowerCase() === code.toLowerCase()) return { right: true, text: `Right, it was ${code}.` }
  if (answer.length !== code.length) return { right: false, text: `The code was ${code}. It has ${code.length} characters, and you typed ${answer.length}.` }
  const wrong = [...code].filter((c, i) => c.toLowerCase() !== answer[i].toLowerCase()).length
  return { right: false, text: `The code was ${code}. You read ${code.length - wrong} of ${code.length} right, but a site only accepts the whole code.` }
}
