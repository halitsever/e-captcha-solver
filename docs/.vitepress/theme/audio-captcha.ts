export const LANGUAGES: [string, string][] = [
  ['en', 'English'],
  ['es', 'Spanish'],
  ['de', 'German'],
  ['fr', 'French'],
  ['pt', 'Portuguese'],
  ['it', 'Italian'],
  ['tr', 'Turkish'],
  ['ja', 'Japanese'],
]

export const newDigits = (length = 6, random = Math.random) => Array.from({ length }, () => Math.floor(random() * 10)).join('')

/** Digits only, so "4 7 1" and "4-7-1" count like "471". */
export const clean = (text: string) => text.replace(/\D/g, '')

export function check(digits: string, typed: string): string {
  const answer = clean(typed)
  if (!answer) return ''
  if (answer === digits) return 'Right. You heard every digit.'
  if (answer.length !== digits.length) return `Not right. You typed ${answer.length} ${answer.length === 1 ? 'digit' : 'digits'}, the clip had ${digits.length}: ${digits}.`
  const missed = [...digits].filter((d, i) => d !== answer[i]).length
  return `Not right. ${missed} of ${digits.length} digits ${missed === 1 ? 'was' : 'were'} different. The clip said ${digits}.`
}

/** Brown noise: a low rumble under the voice. */
export function noise(context: BaseAudioContext, seconds = 2): AudioBuffer {
  const buffer = context.createBuffer(1, context.sampleRate * seconds, context.sampleRate)
  const data = buffer.getChannelData(0)
  let last = 0
  for (let i = 0; i < data.length; i++) {
    last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02
    data[i] = last * 3.5
  }
  return buffer
}
