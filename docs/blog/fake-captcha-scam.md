---
title: "Fake Captcha: What to Do If You Saw, Pasted or Ran It"
titleTemplate: false
description: "Did a captcha tell you to press Windows+R and paste? Pick how far you got to see what to do, and paste the copied text to read what the command does."
headline: "Fake captcha: how to spot one and what to do next"
date: "2026-11-28"
updated: "2027-01-01"
keyword: "fake captcha"
faq: [{"q": "Is a captcha that asks me to press Windows+R real?", "a": "No. Real captchas never ask you to open the Run dialog, a terminal or PowerShell, or to paste a command. Close the page."}, {"q": "Can I get a virus from clicking a fake captcha?", "a": "The click alone is low risk. ESET says that clicking inside the checkbox isn't enough to install malware. The danger starts when you run the command, install a file or add an extension."}, {"q": "What does the fake captcha command do?", "a": "It downloads and runs malware, most often an information stealer that takes saved passwords, cookies and crypto wallets, according to Microsoft Threat Intelligence."}, {"q": "Can fake captchas infect a Mac?", "a": "Yes. Microsoft describes a campaign that gave Mac users a Terminal command which installed Atomic macOS Stealer."}, {"q": "Where do I report a fake captcha?", "a": "In the US, report it to the FTC at ReportFraud.ftc.gov."}]
---

# Fake captcha: how to spot one and what to do next

<p class="post-meta">By <a href="https://halit.org">Halit Sever</a> · <time datetime="2026-11-28">28 November 2026</time> · Updated <time datetime="2027-01-01">1 January 2027</time></p>

<p class="lead">A captcha that tells you to press keys, paste something and press Enter is fake. It put a command on your clipboard, and running it installs malware. Pick how far you got to see what to do now.</p>

<FakeCaptcha />

The steps come from the advice of [ESET](https://www.eset.com/blog/en/home-topics/privacy-and-identity-protection/fake-captcha-scam-clickfix/), the [FTC](https://consumer.ftc.gov/consumer-alerts/2026/06/how-spot-captcha-scam) and Microsoft. The box explains known parts of a command. It is not a virus scanner and never tells you that a text is safe.

## How to tell a fake captcha from a real one

| A real captcha | A fake captcha |
| --- | --- |
| A checkbox, pictures, a slider or a text code inside the page | Steps outside the browser |
| Needs no key combinations | Windows+R, Ctrl+V, Enter, or a Terminal window |
| Gives you nothing to paste | Asks you to paste |
| Installs nothing | Wants a file, an extension or notifications |

No website check needs you to run a command. If a page asks, close it.

## How the trick works

Microsoft Threat Intelligence described it in [Think before you Click(Fix)](https://www.microsoft.com/en-us/security/blog/2025/08/21/think-before-you-clickfix-analyzing-the-clickfix-social-engineering-technique/) in August 2025:

1. A page shows what looks like a human verification step, often copying the look of Google reCAPTCHA or Cloudflare Turnstile.
2. When you click its button, the page silently copies a malicious command to your clipboard.
3. The instructions tell you to open the Windows **Run** dialog (<kbd>Windows</kbd> <kbd>R</kbd>), Windows Terminal or PowerShell, paste with <kbd>Ctrl</kbd> <kbd>V</kbd> and press <kbd>Enter</kbd>.
4. The command downloads and runs the real payload. Microsoft lists information stealers such as Lumma Stealer as the most common result, along with remote access tools and loaders.

Macs are targeted too. Microsoft describes a campaign that showed a fake captcha and, on macOS, gave a Terminal command that asked for the user's password and installed Atomic macOS Stealer, which takes browser cookies, passwords and crypto wallets.

## If you already ran it

Choose "I pasted it and pressed Enter" in the tool above for the steps in order. Two things are easy to get wrong:

- **Changing passwords on the same computer.** If a stealer is still running, it gets the new ones too. Use another device.
- **Stopping after the password change.** Stealers also copy browser cookies, which keep you signed in. Sign out of all other sessions in each account.

A scan that finds nothing is not proof. Microsoft says the final malware is often loaded into memory and seldom saved as a program file. If the computer holds bank or work accounts, ask a professional or your IT team whether to reinstall it.

### See what was run on Windows

Windows remembers what was started from the Run dialog. Press <kbd>Windows</kbd> <kbd>R</kbd> and click the arrow at the right of the box to see the list, without starting anything from it. Microsoft's investigators read the same list from the registry, under `HKEY_CURRENT_USER\Software\Microsoft\Windows\CurrentVersion\Explorer\RunMRU`. Take a photo of the entry for your IT team, and paste nothing back into the box.

## Why it works

People are used to captchas, and they are used to following small steps to get past them. The scam borrows that habit. How a genuine check works is in [what is a captcha](/blog/what-is-a-captcha-challenge) and [what is reCAPTCHA](/blog/what-is-recaptcha).

## FAQ

### Is a captcha that asks me to press Windows+R real?

No. Real captchas never ask you to open the Run dialog, a terminal or PowerShell, or to paste a command. Close the page.

### Can I get a virus from clicking a fake captcha?

The click alone is low risk. ESET says that clicking inside the checkbox isn't enough to install malware. The danger starts when you run the command, install a file or add an extension.

### What does the fake captcha command do?

It downloads and runs malware, most often an information stealer that takes saved passwords, cookies and crypto wallets, according to Microsoft Threat Intelligence.

### Can fake captchas infect a Mac?

Yes. Microsoft describes a campaign that gave Mac users a Terminal command which installed Atomic macOS Stealer.

### Where do I report a fake captcha?

In the US, report it to the FTC at [ReportFraud.ftc.gov](https://reportfraud.ftc.gov/).

## Related posts

- [What is a CAPTCHA challenge-response test?](/blog/what-is-a-captcha-challenge)
- [What reCAPTCHA is and how it decides](/blog/what-is-recaptcha)
- [recaptcha.net: why that domain shows up](/blog/what-is-recaptcha-net)
- [All posts](/blog/)
