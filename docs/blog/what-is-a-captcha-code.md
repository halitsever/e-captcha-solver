---
title: "What Is a Captcha Code? See Examples and Try One"
titleTemplate: false
description: "A captcha code is the distorted text a form asks you to type. Try one here with letters or digits, see real examples, and learn why a right code is refused."
headline: "What is a captcha code?"
date: "2026-11-28"
updated: "2027-01-01"
keyword: "what is a captcha code"
faq: [{"q": "How do I enter a captcha code?", "a": "Type the characters you see in the picture into the field next to it, in the same order and without spaces. If you cannot read them, press the round arrow or reload button for a new picture instead of guessing."}, {"q": "Why does it say invalid captcha code?", "a": "Often the picture is older than your answer. The site keeps the answer for a short time only, and a reload or a second tab replaces it. Load a new picture and type that one straight away."}, {"q": "Why are some letters missing from captcha codes?", "a": "Letters that look alike, such as l and 1 or o and 0, are often left out so people are not asked to guess. E-captcha uses 19 letters and no digits."}, {"q": "What happens if I type the code wrong?", "a": "The site rejects the form and usually shows a new image. Most sites limit the number of attempts."}]
---

# What is a captcha code?

<p class="post-meta">By <a href="https://halit.org">Halit Sever</a> · <time datetime="2026-11-28">28 November 2026</time> · Updated <time datetime="2027-01-01">1 January 2027</time></p>

<p class="lead">A captcha code is the short string of warped letters or digits that a form asks you to type. The site generated it a moment earlier, drew it into an image with noise on top, and kept the real text on its server. Only a person was supposed to be able to read it.</p>

Try a few. "Hard" is what people complain about: more lines, more grain, and letters that run into each other.

<CaptchaCode />

There is nothing to look up. A captcha code is not a password and nobody sends it to you, it is always in the picture on the page. If a page asks you to press keys or paste a command instead, close it: that is a [fake captcha](/blog/fake-captcha-scam).

## Invalid captcha code, although you typed it right

- **The picture is old.** The site keeps the answer for a short time. Load a new picture and type that one straight away.
- **You have the form open twice.** On many sites, the newest picture replaces the answer of the older one. Close the other tab.
- **The site cannot recognise you.** It links the answer to your visit with a cookie. If cookies are blocked for the site, no code can be right.
- **Two characters look alike.** 0 and O, 1 and l, or rn and m. Ask for another picture instead of guessing.
- **A space came along.** This happens with autocorrect and when you paste.

If the picture itself is the problem, many sites have a button with headphones. Here is [how an audio captcha sounds](/blog/audio-captcha).

## Examples of real captcha codes

Here are real E-captcha images from the repository's `samples/` folder. The file names end in the text each image holds:

<p class="samples">
  <img src="/samples/sample_01_merbc.jpg" alt="E-captcha image with the text merbc" width="200" height="50" loading="lazy" />
  <img src="/samples/sample_02_tkcdv.jpg" alt="E-captcha image with the text tkcdv" width="200" height="50" loading="lazy" />
  <img src="/samples/sample_03_rhecf.jpg" alt="E-captcha image with the text rhecf" width="200" height="50" loading="lazy" />
</p>

Each one is a 200 x 50 image with five lowercase letters. The letters are dark or mid-grey, slightly rotated and packed close together, on a background that fades from light on the left to darker on the right, with a line or two drawn across.

## How a captcha code is generated

`gen_synthetic.py` in the repository draws images in the same style, to train the model when real labelled images are scarce. Its steps are a fair picture of how most text captchas are made:

1. **Pick the text.** Five characters at random from the alphabet `abcdefghjkmnrstuvyz`. That set has 19 letters and leaves out i, l, o, p, q, w and x. Dropping look-alike characters is common in text captchas, so a person is not asked to tell `l` from `1`.
2. **Paint the background.** A horizontal gradient from about 245-255 grey on the left to 120-145 on the right, darkened slightly towards the bottom.
3. **Draw each letter on its own.** A random bold sans-serif font at 40-48 px, plus or minus 2 px per letter. About 60% of letters are dark (grey 15-80) and the rest lighter (105-175), so some letters barely stand out from the darker side of the background.
4. **Rotate and place.** Each letter turns by up to 7 degrees either way and moves up or down by up to 2 px. The next letter starts at 62-82% of the previous letter's width, so neighbours overlap.
5. **Add clutter.** One or two straight lines cross the whole image, and in 60% of images Gaussian noise is added on top.
6. **Save the answer.** The script writes the file name and the text to a CSV. A website would store the text in the session instead and send only the image.

```bash
python gen_synthetic.py --n 5000 --out synth --labels synth_labels.csv
```

With 19 letters and 5 positions there are 19<sup>5</sup> = 2,476,099 possible codes, so guessing is not an option. The defence has to come from the image being hard to read.

## Is a captcha code case sensitive?

It depends on the site. Many text captchas, E-captcha included, use only lowercase or ignore case when they compare. If a form keeps rejecting a code you are sure you read correctly, try it the way it is drawn, and ask for a new image if you cannot read one.

## How OCR reads a captcha code

A person reads the code by recognising letter shapes. A program can learn the same thing from examples. This repository trains a small CRNN on labelled images of this one style; the [step-by-step OCR walk-through](/blog/how-captcha-ocr-works) shows how it turns an image into the five letters and a confidence score. That model only reads E-captcha. Another site's codes would need their own labelled data and a new training run.

## "What is this captcha?"

If a site shows a captcha you did not expect, the [challenge-response explainer](/blog/what-is-a-captcha-challenge) covers why it appears and the other kinds you may meet, from checkboxes to invisible scores.

## FAQ

### How do I enter a captcha code?

Type the characters you see in the picture into the field next to it, in the same order and without spaces. If you cannot read them, press the round arrow or reload button for a new picture instead of guessing.

### Why does it say invalid captcha code?

Often the picture is older than your answer. The site keeps the answer for a short time only, and a reload or a second tab replaces it. Load a new picture and type that one straight away.

### Why are some letters missing from captcha codes?

Letters that look alike, such as l and 1 or o and 0, are often left out so people are not asked to guess. E-captcha uses 19 letters and no digits.

### What happens if I type the code wrong?

The site rejects the form and usually shows a new image. Most sites limit the number of attempts.

## Related posts

- [What is a CAPTCHA challenge-response test?](/blog/what-is-a-captcha-challenge)
- [Math CAPTCHAs: how they work and where they fall short](/blog/mathematical-captcha)
- [How captcha OCR works, step by step](/blog/how-captcha-ocr-works)
- [All posts](/blog/)
