---
title: "Our Systems Have Detected Unusual Traffic: How to Fix It"
titleTemplate: false
description: "Google says it detected unusual traffic from your computer network? Pick your device and connection to get the steps that stop it, on iPhone too."
headline: "Google says \"unusual traffic from your computer network\": how to stop it"
date: "2026-11-28"
updated: "2026-12-31"
keyword: "our systems have detected unusual traffic"
faq: [{"q": "Is my Google account blocked?", "a": "No. The page is about the network address the searches come from, not your account. Signing in does not change it."}, {"q": "Why does it happen on my phone too?", "a": "Phones on the same Wi-Fi share the network's public address. On mobile data, many customers can share one address as well."}, {"q": "Does unusual traffic mean I was hacked?", "a": "Not necessarily. Shared VPNs and networks are more common causes. If it keeps happening on your own home network without a VPN, scan for malware."}]
---

# Google says "unusual traffic from your computer network": how to stop it

<p class="post-meta">By <a href="https://halit.org">Halit Sever</a> · <time datetime="2026-11-28">28 November 2026</time></p>

<p class="lead">"Our systems have detected unusual traffic from your computer network" means Google has seen automated searches coming from your internet address. That address is often shared, so the searches may not be yours. Solving the captcha lets you go on. To stop the message from coming back, find out what makes your address look busy.</p>

<UnusualTraffic />

## What the message means

Google's help page says the message appears when a network you use, including a VPN, seems to be sending automated traffic to Google Search. The decision is about the network address the searches come from, not about you or your account. In most cases the page shows a reCAPTCHA, and once you solve it, searching works again.

## Unusual traffic on iPhone and iPad

On an iPhone the reason is often iCloud Private Relay, which comes with every iCloud+ plan. It hides your address by sending Safari through relays, and many other people leave through the same relays. Google then sees all those searches from one place.

- **Test it for one page:** in Safari, tap the Page Menu button next to the address, then **Show IP Address**.
- **Pause it:** open **Settings > your name > iCloud > Private Relay** and tap **Turn Off Until Tomorrow**. It comes back by itself within 24 hours.
- **Turn it off for one network:** open **Settings > Wi-Fi**, tap the info button next to the network and turn off **Limit IP Address Tracking**. For mobile data the same switch is under **Settings > Cellular**.

These steps are from Apple's pages on [Private Relay](https://support.apple.com/guide/iphone/protect-web-browsing-icloud-private-relay-iph499d287c2/ios) and [managing it per website and network](https://support.apple.com/en-us/102022). With Private Relay off, websites and your network provider see your real address again, so turn it back on if it was not the cause.

Do you not use iCloud+? Then a VPN app or your mobile carrier is more likely. Carriers put many customers behind one address.

## Unusual traffic in incognito mode

A private window starts without your cookies. Google cannot see that you solved the check a minute ago in a normal window, so it may ask again. Private windows do not hide your address either: if the network is the cause, the message appears in both.

## Common causes

Google's [help page on unusual traffic](https://support.google.com/websearch/answer/86640) lists these:

- **A shared VPN.** Many people use the same VPN exit address. If any of them run automated searches, everyone on that address can get the captcha. Google mentions IPv6 tunnel services in the same breath.
- **A shared network.** At a school, office, café or dormitory, all devices often share one public address.
- **A shared internet provider.** Some providers put many customers behind the same public address.
- **Malware.** A program on your computer, or on another device on your network, may be sending searches in the background.

Tools and browser extensions that fetch search results automatically send automated traffic too. Google does not publish the exact rules it uses.

## When no captcha appears

Google says to check that your browser supports reCAPTCHA and that JavaScript is turned on. Strict privacy extensions can hide the box as well, so pause them for google.com and reload.

On a work or school network, only the people who run it can find the device behind the searches. Google notes that once the automated searches stop, everyone there can search normally again.

## How long does it last?

Google does not give a fixed time. Solving the captcha clears it for your browser. If automated traffic keeps coming from the same address, the page can come back.

## The same message on other sites

"Sorry, we have detected unusual traffic from your network" with a slider to drag is not from Google. Shops such as AliExpress and Alibaba show it, and each site decides on its own when. The same things help: turn off the VPN, try another network, and allow cookies and JavaScript for the site. Solving Google's check does nothing for theirs.

## What not to do

Do not install "captcha solver" extensions or services to get past this page. They send your traffic, and sometimes your browsing data, through a third party, and automated querying of Google Search is what triggers the page in the first place. If you need search results in a program, use an official API.

## The captcha behind the page

The page is a standard reCAPTCHA challenge: a checkbox that may open an image task. It works on the [challenge-response](/blog/what-is-a-captcha-challenge) principle like every other captcha. Google issues a challenge, your browser returns a token, and Google's server checks it before it sends you back to your search.

## FAQ

### Is my Google account blocked?

No. The page is about the network address the searches come from, not your account. Signing in does not change it.

### Why does it happen on my phone too?

Phones on the same Wi-Fi share the network's public address. On mobile data, many customers can share one address as well.

### Does unusual traffic mean I was hacked?

Not necessarily. Shared VPNs and networks are more common causes. If it keeps happening on your own home network without a VPN, scan for malware.

## Related posts

- [What is a CAPTCHA challenge-response test?](/blog/what-is-a-captcha-challenge)
- [What reCAPTCHA is and how it decides](/blog/what-is-recaptcha)
- [Why reCAPTCHA verification failed, and what to do](/blog/recaptcha-verification-failed)
- [All posts](/blog/)
