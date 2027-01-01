/** What the visitor did. Steps follow the ESET, FTC and Microsoft pages linked in the post. */
export type Did = 'saw' | 'copied' | 'ran' | 'installed' | 'allowed'
export const DID: [Did, string][] = [
  ['saw', 'I only saw the page or ticked the box'],
  ['copied', 'I pasted or copied something, but did not press Enter'],
  ['ran', 'I pasted it and pressed Enter'],
  ['installed', 'I installed a file or an extension'],
  ['allowed', 'I clicked Allow for notifications'],
]
const CLEAN = [
  'Disconnect the computer from the internet.',
  'Run a full scan with your security software.',
  'Take another device that you trust. Change your passwords there, email and bank first.',
  'On that other device, sign out of all other sessions and turn on two-step verification. Stolen cookies can keep a thief signed in after a new password.',
  'Watch your bank and crypto accounts. Is it a work computer? Call your IT team now.',
]
export const STEPS: Record<Did, { result: string; steps: string[] }> = {
  saw: {
    result: 'You are most likely fine. Seeing the page or ticking the box does not run the command.',
    steps: ['Close the tab and do not go back to it.', 'Copy any harmless word, so the command is no longer on your clipboard.', 'Delete anything that was downloaded without opening it.'],
  },
  copied: {
    result: 'Nothing has run yet. Do not press Enter.',
    steps: ['Close the Run, Terminal or PowerShell window with the mouse.', 'Copy any harmless word. That replaces the command on your clipboard.', 'Close the web page, then run a scan to be sure.'],
  },
  ran: { result: 'Treat the computer as infected, even if nothing seemed to happen.', steps: CLEAN },
  installed: {
    result: 'Treat the computer as infected until a scan says otherwise.',
    steps: [CLEAN[0], 'Remove the extension or program you installed.', ...CLEAN.slice(1)],
  },
  allowed: {
    result: 'The site can now send you pop-ups. They often lead to more scams.',
    steps: ['Open your browser’s settings and search for “notifications”.', 'Find the site in the list of sites that may send notifications and remove it.', 'Do not click the pop-ups that already arrived.'],
  },
}

export interface Part { name: string; meaning: string }
export interface Reading { kind: 'command' | 'address' | 'plain'; title: string; parts: Part[] }

const PARTS: [RegExp, string, string][] = [
  [/\b(powershell|pwsh)(\.exe)?\b/i, 'PowerShell', 'Starts the Windows command tool. Microsoft says it is the program these scams use most.'],
  [/\bmshta(\.exe)?\b/i, 'mshta', 'A Windows program that can run a script straight from a web address.'],
  [/\bmsiexec(\.exe)?\b/i, 'msiexec', 'The Windows installer. It can fetch and install a program from the internet.'],
  [/\brundll32(\.exe)?\b/i, 'rundll32', 'A Windows program that runs code out of a file, also from another computer.'],
  [/\b[wc]script(\.exe)?\s+\S*[.\/\\:]/i, 'Windows Script Host', 'Runs script files on Windows.'],
  [/\bcmd(\.exe)?\s*\/[a-z]/i, 'cmd', 'Opens the Windows Command Prompt and runs what follows.'],
  [/\bosascript\b/i, 'osascript', 'Runs an AppleScript on a Mac. It can show a fake password window.'],
  [/\b(iwr|irm|invoke-webrequest|invoke-restmethod|downloadstring|downloadfile|start-bitstransfer)\b/i, 'Download', 'Fetches something from the internet.'],
  [/(^|[\s;&|("'`])(curl|wget)(\.exe)?\s+(-|["']?\S+[.\/:]\S)/i, 'curl or wget', 'Downloads a file from the internet.'],
  [/\b(iex|invoke-expression)\b/i, 'Run what was downloaded', 'Runs the text it is given as a command.'],
  [/\|\s*(sudo\s+)?(ba|z|da)?sh\b|\b(ba|z)sh\s+-c\b/i, 'Into the shell', 'Hands the text straight to the Mac or Linux command line, which runs it.'],
  [/(^|\s)-w(indowstyle)?\s+(h(idden)?|1)\b/i, 'Hidden window', 'Keeps the window out of sight, so you do not see it work.'],
  [/(^|\s)-e(c|nc|ncodedcommand)?\s+[a-z0-9+/=]{16,}|frombase64string|base64\s+(-d|-D|--decode)/i, 'Scrambled text', 'The real command is encoded so that you cannot read it.'],
  [/\bsudo\b/i, 'sudo', 'Asks for your password and runs with full rights.'],
]

/** Explains a pasted text. It never calls a text safe. */
export function read(input: string): Reading {
  const text = input.trim()
  const parts = PARTS.filter(([test]) => test.test(text)).map(([, name, meaning]) => ({ name, meaning }))
  const note = text.match(/(?:^|\s)#\s*(.*(?:robot|captcha|verif|human|cloudflare).*)$/im)
  if (note) parts.push({ name: 'A note to fool you', meaning: `The computer ignores the text after the # sign. It is there for you to read: “${note[1].trim().slice(0, 80)}”` })
  const host = text.match(/\bhttps?:\/\/([^\s/'"()|;<>]+)/i)?.[1]
  if (parts.length) {
    if (host) parts.push({ name: host.slice(0, 80), meaning: 'The address it contacts. Do not open it.' })
    return { kind: 'command', title: 'This is a command for your computer, not a captcha code. Do not run it.', parts }
  }
  if (/^https?:\/\/\S+$/i.test(text)) return { kind: 'address', title: 'This is a web address. A real captcha never asks you to paste one.', parts }
  return { kind: 'plain', title: 'No known command in this text. That does not make it safe: if a web page told you to paste it outside the browser, do not.', parts }
}
