---
title: "Audio Captcha: Try One and Get Past a Hard One"
titleTemplate: false
description: "Listen to an audio captcha and type what you hear. Then see how to get one in reCAPTCHA, why the clips sound so creepy, and what hCaptcha offers instead."
headline: "Audio captcha: hear an example and find your way through"
date: "2026-11-28"
updated: "2027-01-01"
keyword: "audio captcha"
faq: [{"q": "Why are captcha audios so creepy?", "a": "They are distorted on purpose. Noise, odd timing and random words make the clip harder for speech recognition, and stranger for you."}, {"q": "How do I switch reCAPTCHA to audio?", "a": "Press the headphones button in the picture puzzle. Type the numbers you hear, and press R in the box to hear them again."}, {"q": "What is an audio captcha?", "a": "A captcha that plays letters, digits or words over noise and asks you to type what you heard. It is the alternative to image and text captchas for people who cannot see them."}, {"q": "Are audio captchas accessible?", "a": "Only partly. The W3C notes they fail deaf-blind users, people without sound or in noisy places, non-English speakers and many users with cognitive disabilities."}, {"q": "Can bots solve audio captchas?", "a": "Yes. The W3C note cites a study with a 90% success rate against Google's audio reCAPTCHA."}]
---

# Audio captcha: hear an example and find your way through

<p class="post-meta">By <a href="https://halit.org">Halit Sever</a> · <time datetime="2026-11-28">28 November 2026</time> · Updated <time datetime="2027-01-01">1 January 2027</time></p>

<p class="lead">An audio captcha plays a short recording of letters, digits or words over background noise and asks you to type what you heard. It exists because image and text captchas lock out people who cannot see them. It solves that for some users and creates new problems for others.</p>

<AudioCaptcha />

Play it once with no noise and once with a lot, and you can hear the problem: the noise is there to confuse software, but it gets in your way too.

## How to get the audio version

| Captcha | Instead of pictures |
| --- | --- |
| reCAPTCHA | Press the headphones button in the picture puzzle |
| AWS WAF (Amazon) | Switch between the picture and audio puzzle |
| hCaptcha | No audio. A text challenge, or an accessibility cookie |
| Cloudflare Turnstile | Nothing to solve, at most a checkbox |

[AWS WAF](https://docs.aws.amazon.com/waf/latest/developerguide/waf-captcha-puzzle-examples.html) plays spoken instructions over background noise. hCaptcha's text challenge only shows up where the site turned it on. The cookie is available by default on every site that uses hCaptcha, and you get it by [signing up on its accessibility page](https://www.hcaptcha.com/accessibility).

## If you cannot make out the audio

These steps are for reCAPTCHA, from [Google's help page](https://support.google.com/recaptcha/answer/6175971?hl=en):

1. Press **Play**, then type the numbers you hear into the box below it.
2. Press **R** while you are in the box to hear the clip again from the start.
3. If it does not play, use the download link and open the file in your own player. There you can also slow it down or turn it up.
4. Ask for a different clip with the reload button. A wrong answer also gives you a new one.
5. Fill in the rest of the form first. The check expires after a while, and then you have to start over.

If reCAPTCHA refuses you before you hear anything, the clip is not the problem. See [reCAPTCHA verification failed](/blog/recaptcha-verification-failed) or [unusual traffic from your network](/blog/google-captcha-unusual-traffic). If nothing works, write to the site and ask for another way in.

## Why captcha audio sounds so creepy

It is distorted on purpose. Speech recognition is good at clean recordings, so the clips get noise and distortion. The W3C note says listeners often hear what seems to be a word and turns out to be background noise. hCaptcha gives this as a reason not to offer audio at all: attackers forced audio challenges to add "noise, odd timing, unusual word combinations". A flat voice reading random words over a hiss is bound to sound eerie.

## How it works

The site generates a random answer, turns it into speech, adds noise or distortion so that speech recognition has a harder time, and plays it through a button next to the visual challenge. You type the answer, and the server compares it with the one it generated, the same [challenge-response](/blog/what-is-a-captcha-challenge) check that a [text captcha code](/blog/what-is-a-captcha-code) uses. reCAPTCHA's image challenge, for example, has a headphones button that switches to an audio task.

## Who it fails

The W3C's note [Inaccessibility of CAPTCHA](https://www.w3.org/TR/turingtest/) (a 2021 draft update by the Accessible Platform Architectures Working Group) lists the problems:

- **Deaf-blind users**, people without working sound, and anyone in a noisy place cannot use it.
- **Language.** Audio captchas are almost always in English, which the note says leaves non-English speakers behind.
- **Replay.** Few audio captchas have an easy, reliable way to play the clip again.
- **Cognitive load.** Remembering a string of distorted letters while typing them makes audio a poor choice for users with cognitive disabilities.

## It does not stop bots well either

The same note points out that robots can recognise spoken content too, and cites a University of Maryland study with a 90% success rate against Google's audio reCAPTCHA. The noise that is meant to stop speech recognition hurts human listeners just as much.

This mirrors what happened to text captchas. A small model can learn one style of distorted text, as the [CRNN in this repository](/guide/crnn) does for E-captcha images, and speech models do the same for distorted audio.

## What the W3C suggests instead

- **Offer several alternatives** whenever an interactive captcha is used, so nobody is left with only one way through.
- **Prefer non-interactive checks**, which the note says pose no accessibility challenges: risk scoring in the background, such as [reCAPTCHA v3](/blog/what-is-recaptcha), rate limits, and honeypot fields.
- **Use account-level checks** such as two-step or multi-device verification where a person really needs to be confirmed.

A [math captcha](/blog/mathematical-captcha) is sometimes suggested as an accessible option. It is readable by screen readers, but it adds a calculation, and it is just as easy for scripts.

## FAQ

### Why are captcha audios so creepy?

They are distorted on purpose. Noise, odd timing and random words make the clip harder for speech recognition, and stranger for you.

### How do I switch reCAPTCHA to audio?

Press the headphones button in the picture puzzle. Type the numbers you hear, and press R in the box to hear them again.

### What is an audio captcha?

A captcha that plays letters, digits or words over noise and asks you to type what you heard. It is the alternative to image and text captchas for people who cannot see them.

### Are audio captchas accessible?

Only partly. The W3C notes they fail deaf-blind users, people without sound or in noisy places, non-English speakers and many users with cognitive disabilities.

### Can bots solve audio captchas?

Yes. The W3C note cites a study with a 90% success rate against Google's audio reCAPTCHA.

## Related posts

- [What is a CAPTCHA challenge-response test?](/blog/what-is-a-captcha-challenge)
- [Math CAPTCHAs: how they work and where they fall short](/blog/mathematical-captcha)
- [What reCAPTCHA is and how it decides](/blog/what-is-recaptcha)
- [All posts](/blog/)
