---
title: "OCR With OpenCV in Python: Clean the Image, Copy the Code"
titleTemplate: false
description: "Clean a photo or scan for OCR and copy the Python code. Try OpenCV's threshold, blur and resize on your own image, then let Tesseract read the text."
headline: "OCR with OpenCV and Tesseract in Python"
date: "2026-11-28"
updated: "2026-12-31"
keyword: "ocr opencv python"
faq: [{"q": "Can OpenCV do OCR?", "a": "Not by itself. Most people use OpenCV to clean the image and Tesseract to read it. OpenCV can also run a text recognition model, but you have to supply the model file."}, {"q": "Which threshold is best for OCR?", "a": "Otsu for a scan or screenshot with even light. Adaptive for a photo with a shadow, because it decides for each part of the image on its own."}, {"q": "How do I read text from an image with OpenCV in Python?", "a": "Open it in gray with cv2.imread, make small text larger, turn it black and white, then pass the result to pytesseract.image_to_string. The tool on this page writes that code."}, {"q": "Why does pytesseract return an empty string?", "a": "Often the text is too small, light on dark, or a single word read as a whole page. Enlarge it, invert it, or set --psm 7 for a line and --psm 8 for a word."}]
---

# OCR with OpenCV and Tesseract in Python

<p class="post-meta">By <a href="https://halit.org">Halit Sever</a> · Updated <time datetime="2026-12-31">31 December 2026</time></p>

<p class="lead">OpenCV cleans the image and Tesseract reads the text. Most wrong results come from the first half. Try the steps on your own image here, and copy the code when the letters look clear.</p>

<OcrClean />

The preview does the same calculations as OpenCV, written again in JavaScript. It was not compared with OpenCV pixel by pixel, so small differences are possible, mostly because browsers enlarge images in their own way.

## Install both parts

`pytesseract` only calls the Tesseract program, so you need that too.

```bash
pip install opencv-python pytesseract

# Debian or Ubuntu
sudo apt install tesseract-ocr
# macOS with Homebrew
brew install tesseract
```

On a server without a screen, install `opencv-python-headless` in place of `opencv-python`.

## What each step is for

- **Enlarge.** Tesseract works best at 300 dots per inch or more. Screenshots and small crops are far below that, so make them two or three times larger.
- **Remove specks.** `medianBlur` takes out dots and leaves the letters. An enlarged image has enlarged dots, so the code uses a size of 5 there and 3 otherwise. If thin letters break, leave this step out.
- **Otsu.** It finds one limit between dark and light for the whole image. Tesseract already does this on its own, so it changes little on a clean scan.
- **Adaptive.** It compares each pixel with the area around it, so a shadow on one side does no harm. Switch the example above to Otsu to see the difference.
- **Invert.** Tesseract 4 and later want dark text on a light background.

These points are from Tesseract's own page on [better results](https://github.com/tesseract-ocr/tessdoc/blob/main/ImproveQuality.md), apart from the size for the specks.

### How to set block size and C

The block has to be larger than a letter, or thick letters turn hollow. Start at about twice the height of a capital letter. It must be an odd number.

`C` decides how much darker than its surroundings a pixel must be to stay black. Raise it when the background is spotted, and lower it when letters break apart.

## Get the position of each word

```python
data = pytesseract.image_to_data(img, config="--psm 6", output_type=pytesseract.Output.DICT)
for i, word in enumerate(data["text"]):
    if word.strip() and float(data["conf"][i]) > 60:
        x, y, w, h = (data[key][i] for key in ("left", "top", "width", "height"))
        print(word, x, y, w, h)
```

If you made the image twice as large, divide the numbers by two before you draw them on the original.

## Reading text with OpenCV alone

Since version 4.5, OpenCV can also read text itself, with a trained model that you download. It has two classes for this.

From OpenCV's [text spotting tutorial](https://github.com/opencv/opencv/blob/4.x/doc/tutorials/dnn/dnn_text_spotting/dnn_text_spotting.markdown) (OpenCV 4.5 or later):

- **`TextDetectionModel`** finds where text is. It supports DB models (`TextDetectionModel_DB`) and EAST models (`TextDetectionModel_EAST`), and returns four-point boxes.
- **`TextRecognitionModel`** reads a cropped image of one line of text. It only supports CNN + RNN + CTC models, the CRNN family, with `CTC-greedy` or `CTC-prefix-beam-search` decoding.

OpenCV ships no weights itself. The tutorial links pretrained ONNX files, for example a CRNN with 36 classes (digits and lowercase letters) trained on the synthetic MJSynth dataset, and a 94-class model with capitals and punctuation.

### One line of text in Python

The tutorial's example is C++. This is the same code with OpenCV's Python bindings, which name the classes `cv.dnn_TextRecognitionModel` and so on, as OpenCV's own Python tests do. It was not run for this post, so treat it as a starting point:

```python
import cv2 as cv

model = cv.dnn_TextRecognitionModel("crnn_cs.onnx")
model.setDecodeType("CTC-greedy")
with open("alphabet_94.txt", encoding="utf-8") as f:
    model.setVocabulary([line.rstrip("\n") for line in f])

# Scale and mean map pixels from 0..255 to -1..1, at the model's 100x32 input size.
model.setInputParams(scale=1 / 127.5, size=(100, 32), mean=(127.5, 127.5, 127.5))

image = cv.imread("text_line.png")
print(model.recognize(image))
```

The tutorial's own test image prints `welcome`. For a full photo, run a `TextDetectionModel` first, crop each box, and pass the crops to `recognize`.

## How this compares with the model in this repository

The [E-captcha model](/guide/crnn) is the same architecture, trained for one job:

| | OpenCV's sample CRNN | This repository |
| --- | --- | --- |
| Input | 100 x 32 | 200 x 50 grayscale |
| Pixel scaling | 0..255 to -1..1 | 0..255 to -1..1 |
| Classes | 36 or 94 plus the CTC blank | 19 letters plus the blank |
| Trained on | Synthetic and real scene text | E-captcha images and synthetic look-alikes |
| Decoding | Greedy or prefix beam search | Greedy, in `model_ctc.greedy_decode` |

The preprocessing lines up, but the exported file does not drop straight into OpenCV: `export_onnx.py` writes the output as (batch, time, classes), while `TextRecognitionModel` expects (time, batch, classes). The model would need a transpose before export, and we have not tested that path. To run this model without PyTorch, the [ONNX and Node.js guide](/guide/onnx-node) uses onnxruntime instead.

## When to use what

- **Printed text in documents or screenshots:** OpenCV and Tesseract, as above. [Python OCR](/blog/python-ocr-image-to-text) shows it without OpenCV.
- **Text in photos and scenes:** OpenCV's detector plus a trained model.
- **One fixed, distorted style:** a small CRNN trained on that style, as compared in [Tesseract vs a trained CRNN](/blog/tesseract-vs-crnn-captcha).

## FAQ

### Can OpenCV do OCR?

Not by itself. Most people use OpenCV to clean the image and Tesseract to read it. OpenCV can also run a text recognition model, but you have to supply the model file.

### Which threshold is best for OCR?

Otsu for a scan or screenshot with even light. Adaptive for a photo with a shadow, because it decides for each part of the image on its own.

### How do I read text from an image with OpenCV in Python?

Open it in gray with cv2.imread, make small text larger, turn it black and white, then pass the result to pytesseract.image_to_string. The tool on this page writes that code.

### Why does pytesseract return an empty string?

Often the text is too small, light on dark, or a single word read as a whole page. Enlarge it, invert it, or set --psm 7 for a line and --psm 8 for a word.

## Related posts

- [How captcha OCR works, step by step](/blog/how-captcha-ocr-works)
- [Python OCR: image to text with and without Tesseract](/blog/python-ocr-image-to-text)
- [Tesseract vs a trained CRNN for captcha text](/blog/tesseract-vs-crnn-captcha)
- [All posts](/blog/)
