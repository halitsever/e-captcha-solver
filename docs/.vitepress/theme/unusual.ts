export type Device = 'iphone' | 'android' | 'mac' | 'pc'
export type Network = 'home' | 'mobile' | 'shared'
export type Others = 'one' | 'all' | 'unsure'

export interface Plan {
  cause: string
  steps: string[]
}

const RELAY: Partial<Record<Device, string>> = {
  iphone:
    'Using Safari with iCloud+? Private Relay is the first thing to test. Tap the Page Menu button next to the address and then Show IP Address. If the message goes away, open Settings > your name > iCloud > Private Relay and choose Turn Off Until Tomorrow.',
  mac: 'Using Safari with iCloud+? Private Relay is the first thing to test. In the menu bar choose View > Reload and Show IP Address. If the message goes away, turn Private Relay off in System Settings > your name > iCloud.',
}

const PHONE = (device: Device) => device === 'iphone' || device === 'android'

/** Steps in the order that rules out the most likely cause first. */
export function plan(device: Device, network: Network, others: Others): Plan {
  const steps: string[] = []
  const relay = RELAY[device]
  if (others !== 'all' && relay) steps.push(relay)
  if (others !== 'all') steps.push('Turn off any VPN or proxy, including one built into your browser or a security app, and search again.')
  else if (network === 'home') steps.push('Check the router for a VPN. If one runs there, turn it off and search again.')
  if (network === 'mobile') {
    steps.push('Turn airplane mode on for ten seconds and off again. Your carrier often gives you another address.')
    steps.push('Search once over Wi-Fi. If that works, other customers behind the same carrier address cause the message, and only the carrier can change that.')
  } else if (network === 'shared') {
    steps.push(PHONE(device) ? 'Switch to mobile data and search again. If that works, the network is the cause.' : 'Use your phone as a hotspot and search again. If that works, the network is the cause.')
    steps.push('Tell the people who run the network. Google asks them to find the device that sends automated searches.')
  } else {
    if (others !== 'one') steps.push('Switch the other devices off one at a time, starting with computers that run scripts, SEO tools or unknown programs, and search again after each.')
    steps.push('Restart the router. Many providers hand out another address when it reconnects.')
  }
  if (others !== 'all') {
    steps.push(PHONE(device) ? 'Try another browser on the phone. If only one browser shows the message, clear its cookies for google.com.' : 'Open a browser without extensions. If the message is gone, turn your extensions off one at a time, starting with SEO and search tools.')
  }
  if (network === 'home') steps.push(device === 'iphone' ? 'Scan the computers on your Wi-Fi for malware.' : `Scan ${device === 'android' ? 'the phone and the computers on your Wi-Fi' : 'this computer'} for malware.`)
  if (network === 'home') steps.push('Still there after a day? Ask your internet provider whether you share your address with other customers.')

  const cause =
    others === 'all'
      ? 'Every device has it, so the address of the whole network is the reason, not your device.'
      : network === 'mobile'
        ? 'On mobile data many customers share one address, and Google judges them together.'
        : network === 'shared'
          ? 'On a shared network someone else may be sending the searches Google objects to.'
          : others === 'one'
            ? 'Only this device has it, so look for something on it that changes your address or searches by itself.'
            : 'At home the usual reason is a VPN, Private Relay or a program that searches by itself.'
  return { cause, steps }
}

export type Verdict = 'google' | 'country' | 'fake' | 'unread'

/** Whether an address copied from the address bar belongs to Google's own check. */
export function judge(input: string): Verdict {
  const text = input.trim()
  let url: URL
  try {
    url = new URL(/^[a-z][a-z\d+.-]*:/i.test(text) ? text : `https://${text}`)
  } catch {
    return 'unread'
  }
  if (!/^https?:$/.test(url.protocol) || !url.hostname.includes('.')) return 'unread'
  if (/(^|\.)google\.com$/.test(url.hostname)) return 'google'
  return /^www\.google\.(com?\.)?[a-z]{2}$/.test(url.hostname) ? 'country' : 'fake'
}
