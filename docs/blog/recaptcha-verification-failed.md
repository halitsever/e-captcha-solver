---
title: "reCAPTCHA Verification Failed: Find Your Fix"
titleTemplate: false
description: "Pick the message you see and get the steps that fit, or paste Google's error code if you run the site. Covers expired tokens, blocked scripts and wrong keys."
headline: "Why reCAPTCHA verification failed, and what to do"
date: "2026-11-28"
updated: "2026-12-31"
keyword: "recaptcha verification failed"
faq: [{"q": "What does reCAPTCHA verification failed mean?", "a": "The website asked Google to check your captcha result and did not accept the answer. Usually the result was older than two minutes, had been used before, or the site's keys are set up wrong."}, {"q": "How do I fix reCAPTCHA verification failed?", "a": "Reload the page, fill in the form first, tick the box last and send it once. If it fails again, try a private window and turn off your VPN."}, {"q": "How long is a reCAPTCHA token valid?", "a": "Two minutes, and it can be verified only once, according to Google's reCAPTCHA documentation."}, {"q": "What does timeout-or-duplicate mean?", "a": "The token was older than two minutes or had already been checked. Verify each token once and get a new one for every try."}]
---

# Why reCAPTCHA verification failed, and what to do

<p class="post-meta">By <a href="https://halit.org">Halit Sever</a> · <time datetime="2026-12-31">Updated 31 December 2026</time></p>

<p class="lead">First reload the page, fill in the form, tick the box last and send it once. That solves the most common case, a result that was too old. If it fails again, pick the message you see.</p>

<RecaptchaFail />

## Why it fails although you ticked the box

The green tick only means that your browser got a token from Google. When you send the form, the website passes that token to Google and asks if it is good. "Verification failed" is usually the website's own text for a no at this second step.

Google's [verification page](https://developers.google.com/recaptcha/docs/verify) names two limits: a token is valid for two minutes, and it can be checked only once. So a long form, a second click on the button or the Back button can all lead to the message, although you did nothing wrong.

## On a phone

The same steps apply. To rule out your network, switch between Wi-Fi and mobile data. In an app's built-in browser, open the page in Safari or Chrome instead.

Some sites use reCAPTCHA's mobile check with a QR code. Google's [help page](https://support.google.com/recaptcha) lists what it needs: Google Play Services 25.41.30 or later on Android. On an iPhone or iPad it needs version 16.4 or later, or 15.0 to 16.4 with the reCAPTCHA app.

A real reCAPTCHA never asks you to press Windows + R or paste a command. If a page does, it is a [fake captcha](/blog/fake-captcha-scam).

## If you run the site

Log Google's answer, not only "verification failed". To see it for one token, run this on your server:

```bash
curl https://www.google.com/recaptcha/api/siteverify \
  -d "secret=$RECAPTCHA_SECRET" \
  -d "response=$TOKEN"
```

A token works once, so take a fresh one that your server has not checked yet.

**`timeout-or-duplicate`** means the token is older than two minutes or was checked before. Look for a second request with the same token.

**`invalid-input-response`** says less than its name. On 31 December 2026 Google's server gave this one code for all of these:

- a wrong secret key, or the site key in its place
- no secret key at all
- no token, or a made-up one
- a request with a JSON body instead of form fields

So check the secret and the request format before you blame the token. Google's documentation also lists `missing-input-secret`, `invalid-input-secret`, `missing-input-response` and `bad-request`, but none of them came back in that test.

One more trap: Google's public test keys accept everything. If those keys reach your live site, the check always passes and stops no bots. The answer then shows `testkey.google.com` as the hostname.

If you use the Google Cloud API, the reason is in `tokenProperties.invalidReason`: `EXPIRED`, `DUPE`, `MALFORMED`, `MISSING`, `BROWSER_ERROR` or `UNEXPECTED_ACTION`. Google explains them in the [API reference](https://docs.cloud.google.com/recaptcha/docs/reference/rest/v1/projects.assessments).

With reCAPTCHA v3 there is no box to fail. Google returns a score, and your own limit decides. A limit that is too high turns away real visitors.

For server-side checks in NestJS, and for moving to Cloudflare Turnstile, see [how to verify a captcha on the server](https://projects.halit.org/nest-cloudflare-turnstile/blog/verify-captcha-server-side.html).

## FAQ

### What does reCAPTCHA verification failed mean?

The website asked Google to check your captcha result and did not accept the answer. Usually the result was older than two minutes, had been used before, or the site's keys are set up wrong.

### How do I fix reCAPTCHA verification failed?

Reload the page, fill in the form first, tick the box last and send it once. If it fails again, try a private window and turn off your VPN.

### How long is a reCAPTCHA token valid?

Two minutes, and it can be verified only once, according to Google's reCAPTCHA documentation.

### What does timeout-or-duplicate mean?

The token was older than two minutes or had already been checked. Verify each token once and get a new one for every try.

## Related posts

- [Why Google shows an "unusual traffic" captcha](/blog/google-captcha-unusual-traffic)
- [What reCAPTCHA is and how it decides](/blog/what-is-recaptcha)
- [recaptcha.net: why that domain shows up](/blog/what-is-recaptcha-net)
- [All posts](/blog/)
