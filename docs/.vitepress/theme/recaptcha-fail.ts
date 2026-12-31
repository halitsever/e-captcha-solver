/** What a visitor sees, and what to try in order. The texts in quotes are Google's own, from the widget script and its help pages. */
export type Seen = 'form' | 'expired' | 'connect' | 'queries' | 'missing' | 'phone' | 'owner'
export const SEEN: [Seen, string][] = [
  ['form', '“Verification failed” after I send the form'],
  ['expired', '“Verification expired. Check the checkbox again.”'],
  ['connect', '“Could not connect to the reCAPTCHA service” or “Cannot contact reCAPTCHA”'],
  ['queries', '“Your computer or network may be sending automated queries”'],
  ['missing', 'No checkbox, or a different test than usual'],
  ['phone', 'It wants me to scan a QR code with my phone'],
  ['owner', '“ERROR for site owner”'],
]
export const VISITOR: Record<Seen, { cause: string; steps: string[] }> = {
  form: {
    cause: 'The website rejected the result, often because it was too old or was sent twice.',
    steps: [
      'Reload the page. Do not go back to it with the Back button.',
      'Fill in the form first and tick the box last. The result is good for two minutes and for one try.',
      'Press the send button once.',
      'Try a private window. It starts without your cookies, and most extensions are off there.',
      'Turn off your VPN, or switch from Wi-Fi to mobile data.',
      'If it fails everywhere, write to the site. Its own settings may be wrong.',
    ],
  },
  expired: {
    cause: 'You ticked the box, then waited too long.',
    steps: ['Tick the box again.', 'Send the form right after that. Fill in everything else before you tick it.'],
  },
  connect: {
    cause: 'Your browser could not reach Google’s captcha server.',
    steps: [
      'Check that other sites open, then reload the page.',
      'Turn off ad and script blockers for this site. They have to allow google.com, gstatic.com and recaptcha.net.',
      'Turn off your VPN or proxy.',
      'Try another network, such as mobile data. A work or school network may block it.',
    ],
  },
  queries: {
    cause: 'Google does not trust the network you are on right now.',
    steps: [
      'Turn off your VPN or proxy.',
      'Switch to another network, such as mobile data.',
      'Wait and try again later. Google says the site itself may also be under attack.',
    ],
  },
  missing: {
    cause: 'Your browser cannot show the normal checkbox.',
    steps: [
      'Update your browser. Google supports the two latest major versions.',
      'Check that JavaScript is on.',
      'Turn off extensions that could block it.',
      'Try another browser.',
    ],
  },
  phone: {
    cause: 'This site uses reCAPTCHA’s mobile check, which needs a phone it supports.',
    steps: [
      'On Android, update Google Play Services. Google asks for version 25.41.30 or later.',
      'On an iPhone or iPad with version 15.0 to 16.4, install the reCAPTCHA app from the App Store. From 16.4 on you can use the button without it.',
      'Go back to the check and start it again.',
      'Before you scan, look at the address bar. If the page also wants you to paste a command or install something else, leave it.',
    ],
  },
  owner: {
    cause: 'The website set up its captcha wrong. You cannot fix this one.',
    steps: ['Write to the site and send the exact text you see.', 'If this is your site, choose “I run the site” above and paste the text.'],
  },
}

export type Reason = { match: RegExp; name: string; meaning: string; fix: string }
export const REASONS: Reason[] = [
  { match: /missing-input-secret/i, name: 'missing-input-secret', meaning: 'Your server sent no secret key.', fix: 'Check that the secret is set where the code runs. An environment variable is easy to forget in production.' },
  { match: /invalid-input-secret/i, name: 'invalid-input-secret', meaning: 'The secret key is wrong.', fix: 'Copy the secret key again, without spaces. Do not use the site key, which belongs in the page.' },
  { match: /missing-input-response/i, name: 'missing-input-response', meaning: 'Your server sent no token.', fix: 'Read the form field g-recaptcha-response and send it as response. It is empty if the visitor did not finish the check.' },
  { match: /invalid-input-response/i, name: 'invalid-input-response', meaning: 'Google could not use your token or your secret.', fix: 'This code covers more than a bad token. In a test on 31 December 2026, Google also sent it for a wrong secret, a missing secret, a missing token and a request in JSON. Check in this order: the secret is set and is not the site key, both keys are a pair, the body is form data and not JSON, and the token arrives complete.' },
  { match: /timeout-?or-?duplicate/i, name: 'timeout-or-duplicate', meaning: 'The token is older than two minutes or was already checked.', fix: 'Verify each token once. Turn off the button after the first click, do not repeat the check on a retry, and call grecaptcha.reset() after a failed try.' },
  { match: /bad-request/i, name: 'bad-request', meaning: 'Google could not read your request.', fix: 'Send a POST with the content type application/x-www-form-urlencoded and the fields secret and response.' },
  { match: /\bEXPIRED\b/, name: 'EXPIRED', meaning: 'The token was too old.', fix: 'Create the token when the visitor sends the form, not when the page loads.' },
  { match: /\bDUPE\b/, name: 'DUPE', meaning: 'This token was already checked.', fix: 'Create one assessment per token. Look for retries and double clicks.' },
  { match: /\bMALFORMED\b/, name: 'MALFORMED', meaning: 'The token was damaged on the way.', fix: 'Log its length on both sides. A short database column or a cut-off form field is a common reason.' },
  { match: /\bMISSING\b/, name: 'MISSING', meaning: 'There was no token.', fix: 'Check the name of the field your server reads, and that the page waits for the token before it sends the form.' },
  { match: /\bBROWSER_ERROR\b/, name: 'BROWSER_ERROR', meaning: 'Something failed in the browser, such as the network.', fix: 'Let the visitor try again with a new token.' },
  { match: /\bUNEXPECTED_ACTION\b/, name: 'UNEXPECTED_ACTION', meaning: 'The action name differs between page and server.', fix: 'Use the same action in the page and in expectedAction.' },
  { match: /localhost is not/i, name: 'Localhost is not in the list of supported domains', meaning: 'The key does not allow localhost.', fix: 'Make a separate key for development and add localhost to its domains.' },
  { match: /invalid domain/i, name: 'Invalid domain for site key', meaning: 'This domain is not on the key’s list.', fix: 'Add the domain in the reCAPTCHA console, without https:// and without a path.' },
  { match: /invalid key type/i, name: 'Invalid key type', meaning: 'The key belongs to another kind of reCAPTCHA.', fix: 'Make a key for the version you use: checkbox, invisible or score.' },
  { match: /invalid site key/i, name: 'Invalid site key', meaning: 'Google does not know this site key.', fix: 'Copy the site key again. If it was deleted, make a new pair.' },
]

export type Answer = { reasons: Reason[]; note: string }

export function read(text: string): Answer {
  const reasons = REASONS.filter((reason) => reason.match.test(text))
  const success = /"?success"?\s*[:=]\s*(true|false)/i.exec(text)?.[1]?.toLowerCase()
  const valid = /"?valid"?\s*[:=]\s*true/i.test(text)
  const score = /"?score"?\s*[:=]\s*(\d(?:\.\d+)?)/i.exec(text)?.[1]
  const host = /"?hostname"?\s*[:=]\s*"([^"]+)"/i.exec(text)?.[1]
  let note = ''
  if (host === 'testkey.google.com') {
    note = 'This answer comes from Google’s public test keys, which accept everything. Put your own keys on the live site.'
  } else if (reasons.length === 0 && (success === 'true' || valid)) {
    note = score
      ? `Google accepted the token. The score is ${score}, where 1.0 is very likely a person and 0.0 very likely a bot. If your site still says “failed”, your own limit is higher than this score${/"?action"?\s*[:=]/i.test(text) ? ' or it expects another action' : ''}.`
      : `Google accepted the token${host ? ` for ${host}` : ''}. If your site still says “failed”, the reason is in your own code, for example a hostname check.`
  } else if (reasons.length === 0 && success === 'false') {
    note = 'Google refused the token, but there is no error code in this text. Paste the whole answer, with error-codes.'
  } else if (reasons.length === 0) {
    note = 'No known code in this text. Paste Google’s answer or the message in the box.'
  }
  return { reasons, note }
}
