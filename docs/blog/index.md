---
title: "Captcha and OCR Blog: reCAPTCHA, Scams, OCR"
titleTemplate: false
description: "How captchas and reCAPTCHA work, fake captcha scams, audio captchas, why verification fails, what recaptcha.net is, and how OCR reads text in Python."
---

# Captchas and OCR, explained

<p class="lead">Notes on how captchas work and how OCR models read text images. The examples come from this project's code: a small CRNN-CTC model that reads one captcha style, E-captcha. Nothing here is a guide to getting past other sites' captchas.</p>

## [What is a CAPTCHA challenge-response test?](/blog/what-is-a-captcha-challenge)

What a CAPTCHA challenge-response test is, how the server checks the answer, the main kinds of captcha in use today and why text captchas are easy for OCR.

## [Math CAPTCHAs: how they work and where they fall short](/blog/mathematical-captcha)

What a mathematical captcha looks like, a server-checked Python version, and how bots beat it: a regex reads the sum, and guessing 10 wins 1 time in 9.

## ["Our systems have detected unusual traffic": how to fix it](/blog/google-captcha-unusual-traffic)

Google says it detected unusual traffic from your computer network? Pick your device and connection to get the steps that stop it, on iPhone too.

## [What is a captcha code?](/blog/what-is-a-captcha-code)

A captcha code is the distorted text you type to prove you are human. How a text captcha is generated step by step, with real samples and the code behind them.

## [How captcha OCR works, step by step](/blog/how-captcha-ocr-works)

How OCR solves a text captcha, step by step: preprocessing, a CNN, a bidirectional LSTM, CTC decoding and a confidence score, shown with a real CRNN-CTC model.

## [Python OCR: image to text with and without Tesseract](/blog/python-ocr-image-to-text)

Turn an image into text in Python: pytesseract for clean printed text, with install steps and options, and a trained CRNN for noisy text like captchas.

## [Tesseract vs a trained CRNN for captcha text](/blog/tesseract-vs-crnn-captcha)

Why Tesseract OCR in Python misreads captcha text, what preprocessing can and cannot fix, and why a small CRNN trained on one captcha style reads it better.

## [Captcha ne demek? Captcha kodu nedir?](/blog/captcha-ne-demek)

Captcha ne demek, captcha kodu ve captcha doğrulaması nedir? Sitelerin neden bu testi istediği, captcha türleri ve kod yanlış çıktığında ne yapılacağı.

## [What reCAPTCHA is and how it decides](/blog/what-is-recaptcha)

reCAPTCHA is Google's check that a visitor is a person, not a bot. Pick what you see: a checkbox, pictures, a badge, a QR code or recaptcha.net in Screen Time.

## [recaptcha.net: why that domain shows up](/blog/what-is-recaptcha-net)

recaptcha.net is the domain Google offers for reCAPTCHA where google.com is blocked. Why it shows up in Screen Time, logs and blockers, and if it is safe.

## [Why reCAPTCHA verification failed, and what to do](/blog/recaptcha-verification-failed)

Pick the message you see and get the steps that fit, or paste Google's error code if you run the site. Covers expired tokens, blocked scripts and wrong keys.

## [Fake captcha: how to spot one and what to do next](/blog/fake-captcha-scam)

A captcha that asks you to paste a command is a scam. Pick how far you got to see what to do, and paste the copied text to read what the command does.

## [Audio captcha: hear an example and find your way through](/blog/audio-captcha)

Listen to an audio captcha and type what you hear. Then see how to get one in reCAPTCHA, why the clips sound so creepy, and what hCaptcha offers instead.

## [OCR with OpenCV and Tesseract in Python](/blog/opencv-ocr-python)

Clean a photo or scan for OCR and copy the Python code. Try OpenCV's threshold, blur and resize on your own image, then let Tesseract read the text.
