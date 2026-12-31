---
title: "What Is reCAPTCHA? Meaning, Types and What You Are Seeing"
titleTemplate: false
description: "reCAPTCHA is Google's check that a visitor is a person, not a bot. Pick what you see: a checkbox, pictures, a badge, a QR code or recaptcha.net in Screen Time."
headline: "What reCAPTCHA is and how it decides"
date: "2026-11-28"
updated: "2026-12-30"
keyword: "what is recaptcha"
faq: [{"q": "What does reCAPTCHA mean?", "a": "The name builds on CAPTCHA, short for Completely Automated Public Turing test to tell Computers and Humans Apart. reCAPTCHA is Google's version of that test."}, {"q": "What is the difference between CAPTCHA and reCAPTCHA?", "a": "CAPTCHA is the general name for any test that tells people from bots. reCAPTCHA is one product of that kind, made by Google. hCaptcha and Cloudflare Turnstile are others."}, {"q": "Why am I getting reCAPTCHA all the time?", "a": "Usually because of the connection. Google names shared networks such as a company VPN or public Wi-Fi, an address with a bad history, and attacks on the site itself. Try another network, and allow cookies and JavaScript for the site."}, {"q": "What does reCAPTCHA v3 do?", "a": "It checks requests without any puzzle and gives each one a score from 0.0 (very likely a bot) to 1.0 (very likely a person). The website decides what to do with the score."}, {"q": "Does reCAPTCHA use cookies?", "a": "Google's reCAPTCHA FAQ says it sets a necessary cookie, _GRECAPTCHA, for its risk analysis."}, {"q": "Is reCAPTCHA safe?", "a": "The real one is. It runs inside the page and never asks you to paste a command, enter a password or download a file. A page that does is a fake."}]
---

# What reCAPTCHA is and how it decides

<p class="post-meta">By <a href="https://halit.org">Halit Sever</a> · <time datetime="2026-11-28">28 November 2026</time> · Updated <time datetime="2026-12-30">30 December 2026</time></p>

<p class="lead">reCAPTCHA is Google's service that tells people from bots. A website adds it to a login, a form or a checkout, and it decides whether you are likely a person, sometimes with a puzzle and often without one. Pick what is on your screen to see which kind it is and what to do.</p>

<CaptchaFinder />

The answers follow Google's [reCAPTCHA help page](https://support.google.com/recaptcha/) and developer docs, read on 30 December 2026.

## The versions

| Type | What you see | How it decides |
| --- | --- | --- |
| v2 checkbox | "I'm not a robot" | Passes you at once or opens a challenge, such as picking images |
| v2 invisible | A badge | By default only the most suspicious traffic gets a challenge |
| v3 | A badge | Gives each request a score, without asking you anything |

Version 1, the one with two warped words, was [shut down in March 2018](https://developers.google.com/recaptcha/docs/versions). A site may also hide the badge, as long as it says somewhere in the page that it uses reCAPTCHA.

For v3, Google says the score runs from 0.0 to 1.0, where 1.0 is very likely a good interaction and 0.0 is very likely a bot, and that a site can start with a threshold of 0.5. The site decides what to do with a low score: block the request, ask for a second check, or just log it.

## What happens behind the checkbox

1. The page loads reCAPTCHA's script from Google, which runs its risk analysis in your browser. Google's [reCAPTCHA FAQ](https://developers.google.com/recaptcha/docs/faq) says it sets a necessary cookie, `_GRECAPTCHA`, for that purpose.
2. When you pass, the browser gets a token, a long string, and the form sends it along with your data.
3. The website's server sends the token and a secret key to Google's `siteverify` endpoint and gets back `success`, the time of the challenge and the host name.
4. Each token is valid for two minutes and can be verified only once, according to Google's [verification docs](https://developers.google.com/recaptcha/docs/verify).

That last step is where many failures come from. [reCAPTCHA verification failed](/blog/recaptcha-verification-failed) explains the usual causes.

## What it is called now, and what it costs a site

In Google Cloud, reCAPTCHA is now part of a product named [Fraud Defense](https://docs.cloud.google.com/recaptcha/docs/faq). reCAPTCHA stays as its bot check, and existing keys keep working. Visitors pay nothing. A website gets 10,000 checks a month for free, pays 8 dollars a month up to 100,000 and 1 dollar per 1,000 above that, according to the [price table](https://docs.cloud.google.com/recaptcha/docs/compare-tiers) of December 2026.

## CAPTCHA or reCAPTCHA?

CAPTCHA is the idea, reCAPTCHA is Google's product. The name stands for "Completely Automated Public Turing test to tell Computers and Humans Apart", and every captcha is a [challenge and a response](/blog/what-is-a-captcha-challenge). Older ones showed [distorted text codes](/blog/what-is-a-captcha-code). reCAPTCHA moved on to pictures and then to scores in the background.

Text captchas are within reach of small OCR models, and the model in this repository is an example: it reads one text captcha style, E-captcha. It is not built for reCAPTCHA and does not solve image or score-based checks.

## recaptcha.net in Screen Time

`www.recaptcha.net` is a second address for the same service. Google offers it to websites whose visitors can't reach google.com. If it sits in your Screen Time list or a router log, a page you opened loaded the check from there. [What recaptcha.net is](/blog/what-is-recaptcha-net) has the details, and what breaks when you block it.

## When reCAPTCHA keeps asking

Google's own answers name three reasons: a shared network that sends automated traffic, an internet address with a bad history, and an attack on the site you are visiting. So start with the connection:

1. Switch off the VPN, or move from public Wi-Fi to mobile data.
2. Update your browser. Google supports the two most recent major versions.
3. Allow JavaScript and cookies for the site, and pause extensions that change pages.
4. Still stuck? The site may have set it up wrongly. Tell its owner.

[Why Google shows an unusual traffic captcha](/blog/google-captcha-unusual-traffic) covers the same thing in Google Search.

## FAQ

### What does reCAPTCHA mean?

The name builds on CAPTCHA, short for Completely Automated Public Turing test to tell Computers and Humans Apart. reCAPTCHA is Google's version of that test.

### What is the difference between CAPTCHA and reCAPTCHA?

CAPTCHA is the general name for any test that tells people from bots. reCAPTCHA is one product of that kind, made by Google. hCaptcha and Cloudflare Turnstile are others.

### Why am I getting reCAPTCHA all the time?

Usually because of the connection. Google names shared networks such as a company VPN or public Wi-Fi, an address with a bad history, and attacks on the site itself. Try another network, and allow cookies and JavaScript for the site.

### What does reCAPTCHA v3 do?

It checks requests without any puzzle and gives each one a score from 0.0 (very likely a bot) to 1.0 (very likely a person). The website decides what to do with the score.

### Does reCAPTCHA use cookies?

Google's reCAPTCHA FAQ says it sets a necessary cookie, _GRECAPTCHA, for its risk analysis.

### Is reCAPTCHA safe?

The real one is. It runs inside the page and never asks you to paste a command, enter a password or download a file. A page that does is a fake.

## Related posts

- [What is a CAPTCHA challenge-response test?](/blog/what-is-a-captcha-challenge)
- [recaptcha.net: why that domain shows up](/blog/what-is-recaptcha-net)
- [Why reCAPTCHA verification failed, and what to do](/blog/recaptcha-verification-failed)
- [All posts](/blog/)
