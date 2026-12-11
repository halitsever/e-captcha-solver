---
title: "Math CAPTCHA Examples, Python Code and How Bots Solve Them"
titleTemplate: false
description: "What a mathematical captcha looks like, a server-checked Python version, and how bots beat it: a regex reads the sum, and guessing 10 wins 1 time in 9."
headline: "Math CAPTCHAs: how they work and where they fall short"
date: "2026-11-28"
updated: "2026-12-11"
keyword: "math captcha"
faq: [{"q": "What is an example of a math captcha?", "a": "\"What is 3 + 4?\" next to a text field is the most common one. Others write the sum in words (\"three plus four\"), ask for a missing number (\"4 + ? = 9\") or draw the sum as an image with noise."}, {"q": "Can bots solve math captchas?", "a": "Yes. A text sum is read with one regular expression, a sum in words with a small lookup table, and an image of a sum is an easy OCR job. Bots can also guess: if both numbers run from 1 to 9, always answering 10 passes about one challenge in nine."}, {"q": "Is a math captcha secure?", "a": "It stops simple spam bots. It does not stop someone who targets your site, because the question is easy to read and there are very few possible answers."}, {"q": "Should the answer be checked in JavaScript?", "a": "No. The browser can be skipped entirely. Check the answer on the server and accept each challenge only once."}, {"q": "Are math captchas accessible?", "a": "A plain-text sum works with screen readers, but mental arithmetic is hard for some people, for example those with dyscalculia. On a login form, WCAG 2.2 criterion 3.3.8 counts a calculation as a cognitive function test, so offer another way through."}]
---

# Math CAPTCHAs: how they work and where they fall short

<p class="post-meta">By <a href="https://halit.org">Halit Sever</a> · <time datetime="2026-11-28">28 November 2026</time> · Updated <time datetime="2026-12-11">11 December 2026</time></p>

<p class="lead">A mathematical captcha, or math CAPTCHA, asks the visitor to solve a small sum, such as "What is 3 + 4?", before a form is accepted. It is common in WordPress and other form plugins because it is easy to add and easy for people. It stops bots that fill in every form they find, and little else: a script reads a text sum with one regular expression, and a bot that always answers 10 passes about one challenge in nine. This page shows the common kinds, a version checked on the server, and how bots get past each one.</p>

## How a math captcha works

It is a [challenge-response test](/blog/what-is-a-captcha-challenge) like any other captcha:

1. The server picks two small numbers and an operator, usually addition, and works out the answer.
2. It shows the question, as text or drawn into an image, and keeps the answer where the browser cannot read it.
3. When the form comes back, the server compares the submitted number with the stored answer.

## Math captcha examples

The question comes in a few shapes. They all ask for the same small number and differ only in how hard the question is for a program to read.

| Kind | What the visitor sees | How a bot reads it |
| --- | --- | --- |
| Digits | What is 3 + 4? | One regular expression over the page |
| Words | What is three plus four? | A table from "one" to "ten", then the same expression |
| Other operators | 9 - 2 = ? or 6 x 3 = ? | The same parse with a different operator |
| Missing number | 4 + ? = 9 | Rearranged to 9 - 4 |
| Image | The sum drawn into a picture with lines and noise | OCR with an alphabet of ten digits and a few signs |

Form builders and plugins offer most of these as a setting. On Django, the [django-simple-math-captcha](https://pypi.org/project/django-simple-math-captcha/) package adds a math field to a form. If you write your own, the next section shows the parts that matter.

## A server-checked math captcha in Python

The example below keeps no state per visitor. It signs the answer, an expiry time and a random nonce with HMAC, and sends the signature to the browser as a hidden form field. The browser cannot read the answer from the token, and the server can check it later without a session.

```python
import hashlib
import hmac
import secrets
import time

SECRET = secrets.token_bytes(32)  # load a fixed key from your config instead
USED = set()                      # use a shared store such as Redis with several workers


def sign(answer, expires, nonce):
    msg = f"{answer}:{expires}:{nonce}".encode()
    return hmac.new(SECRET, msg, hashlib.sha256).hexdigest()


def new_challenge():
    a, b = secrets.randbelow(9) + 1, secrets.randbelow(9) + 1
    expires, nonce = int(time.time()) + 300, secrets.token_hex(8)
    token = f"{expires}:{nonce}:{sign(a + b, expires, nonce)}"
    return f"What is {a} + {b}?", token


def check(answer, token):
    expires, nonce, sig = token.split(":")
    if int(expires) < time.time() or nonce in USED:
        return False
    USED.add(nonce)  # one attempt per challenge, right or wrong
    return hmac.compare_digest(sig, sign(answer.strip(), expires, nonce))
```

A few choices in it matter more than the maths:

- **The answer never reaches the browser.** A hidden field holding the answer itself, or a JavaScript check, is the most common mistake in home-made math captchas.
- **Each challenge works once.** The nonce goes into `USED` on the first attempt, right or wrong, so a correct answer cannot be replayed and a wrong one cannot be retried with the same token.
- **Challenges expire.** Five minutes is enough for a person filling in a form.
- **Constant-time comparison.** `hmac.compare_digest` avoids leaking the signature through timing.

Run on Python 3.14 on 11 December 2026: the right answer was accepted, the same token was refused on a second try, a wrong answer followed by the right one was refused, and an expired token was refused.

## How bots solve math captchas

### Reading the question

If the sum is text in the HTML, the bot does not need to understand the page. This function answers the digit, word and operator examples in the table above:

```python
import re

WORDS = "zero one two three four five six seven eight nine ten".split()


def solve(question):
    q = question.lower()
    for word, sign in (("plus", "+"), ("minus", "-"), ("times", "*")):
        q = q.replace(word, sign)
    for n, word in enumerate(WORDS):
        q = re.sub(rf"\b{word}\b", str(n), q)
    a, op, b = re.search(r"(\d+)\s*([-+*x])\s*(\d+)", q).groups()
    a, b = int(a), int(b)
    return a + b if op == "+" else a - b if op == "-" else a * b
```

`solve("What is three plus four?")` returns 7, and `solve("Solve: 6 x 3 =")` returns 18. Writing the sum in words or swapping the operator costs the bot a few more lines, not a new approach.

An image of the sum is a text-recognition problem with a tiny alphabet: ten digits and a few signs. That is easier than the five-letter text this project's [CRNN model](/guide/crnn) was built for, and [captcha OCR](/blog/how-captcha-ocr-works) covers how such a model reads it. Paid solving services also list math captchas among the types they answer.

### Guessing the answer

With two numbers from 1 to 9 there are 81 pairs but only 17 sums, and the sums are not equally likely. Nine pairs add up to 10 (1 + 9, 2 + 8, up to 9 + 1), so a bot that always answers 10 is right one time in nine. Run against the Python example above, that one fixed answer passed 11,090 of 100,000 challenges.

| Question with numbers 1 to 9 | Possible answers | Best blind guess | Right this often |
| --- | --- | --- | --- |
| a + b | 17 | 10 | 1 in 9 (9 of 81 pairs) |
| a - b, never below zero | 9 | 0 | 1 in 5 (9 of 45 pairs) |
| a x b | 36 | 6, 8 or 12 | about 1 in 20 (4 of 81 pairs) |

A guessing bot does not care how the question is written, so an image does not help here. Two things do: one attempt per challenge, which the Python example enforces, and a rate limit per IP address, so a bot cannot ask for a thousand challenges and keep the hundred or so it guesses right. Without one-time challenges, a bot that may retry needs at most 17 tries for any sum.

## Where math captchas fall short

**It does not see behaviour.** Score-based captchas such as [reCAPTCHA v3](/blog/what-is-recaptcha) and managed challenges such as Cloudflare Turnstile look at signals around the request. A math captcha only checks one number.

**It is easy to target.** Everything above works for a script written once for your form. Spam that is aimed at your site in particular gets through.

**It can be a barrier for some people.** Arithmetic under time pressure is hard for people with dyscalculia. A plain-text question at least works with screen readers; an image-only sum needs a text alternative. On a login or signup step, WCAG 2.2 success criterion 3.3.8 (Accessible Authentication, level AA) counts a calculation as a cognitive function test, so the step needs another way through.

## When a math captcha is enough

It suits low-value forms that mostly get drive-by spam: a contact form, a comment box, a newsletter signup. There it stops generic bots that fill in every form they find and never read the page. For logins, signups and anything worth attacking on purpose, use a widget-based captcha whose token you verify on the server, as described in [what a captcha challenge is](/blog/what-is-a-captcha-challenge).

## What to use with it, or instead

- **A honeypot field.** A text input hidden with CSS that people never fill in. Reject any submission where it has a value. It costs visitors nothing and catches the same form-filling bots.
- **A rate limit.** Cap submissions and new challenges per IP address. It is what makes guessing slow.
- **A minimum fill time.** Put the time the form was served into the signed token and reject answers that come back within a second or two.
- **A widget captcha.** reCAPTCHA, hCaptcha or Cloudflare Turnstile, verified on the server, for forms worth attacking.

## FAQ

### What is an example of a math captcha?

"What is 3 + 4?" next to a text field is the most common one. Others write the sum in words ("three plus four"), ask for a missing number ("4 + ? = 9") or draw the sum as an image with noise.

### Can bots solve math captchas?

Yes. A text sum is read with one regular expression, a sum in words with a small lookup table, and an image of a sum is an easy OCR job. Bots can also guess: if both numbers run from 1 to 9, always answering 10 passes about one challenge in nine.

### Is a math captcha secure?

It stops simple spam bots. It does not stop someone who targets your site, because the question is easy to read and there are very few possible answers.

### Should the answer be checked in JavaScript?

No. The browser can be skipped entirely. Check the answer on the server and accept each challenge only once.

### Are math captchas accessible?

A plain-text sum works with screen readers, but mental arithmetic is hard for some people, for example those with dyscalculia. On a login form, WCAG 2.2 criterion 3.3.8 counts a calculation as a cognitive function test, so offer another way through.

## Related posts

- [What is a CAPTCHA challenge-response test?](/blog/what-is-a-captcha-challenge)
- [What is a captcha code?](/blog/what-is-a-captcha-code)
- [How captcha OCR works, step by step](/blog/how-captcha-ocr-works)
- [Audio captchas and accessibility](/blog/audio-captcha)
- [All posts](/blog/)
