<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'

interface Sight {
  id: string
  label: string
  title: string
  text: string
  steps: string[]
  link?: [string, string]
}

const SIGHTS: Sight[] = [
  {
    id: 'box',
    label: 'An “I’m not a robot” box',
    title: 'reCAPTCHA v2, the checkbox',
    text: 'The site wants a check before it accepts your form. Often the click alone is enough.',
    steps: ['Fill in the form first and tick the box last, because the check expires after a while.', 'Tick the box and wait for the green mark.', 'Send the form.'],
  },
  {
    id: 'pictures',
    label: 'Picture squares',
    title: 'A reCAPTCHA v2 challenge',
    text: 'Google was not sure about the click or the connection, so it asks for one more proof.',
    steps: ['Select every square that matches and press Verify.', 'Too hard to see? Press the headphones for a sound version.', 'Getting one after another? Switch off your VPN or leave the shared network and try again.'],
  },
  {
    id: 'qr',
    label: 'A QR code to scan',
    title: 'reCAPTCHA Mobile Verification',
    text: 'Google also lets a phone confirm that you are a person. It works on iPhone and iPad with version 15 or later and on Android with current Google Play Services.',
    steps: ['Scan the code with your phone’s camera and follow the steps there.', 'On iOS 15.0 to 16.4 you need the reCAPTCHA app from the App Store first.', 'Close the page if it asks for a password, a payment or a command.'],
  },
  {
    id: 'badge',
    label: 'Only a small badge',
    title: 'reCAPTCHA v3 or invisible v2',
    text: 'The site checks visits in the background. You have nothing to do.',
    steps: ['Carry on as usual.', 'If a form is refused without a reason, pause your blocker for that site and send it again.'],
  },
  {
    id: 'net',
    label: 'recaptcha.net in a list',
    title: 'Google’s second address for reCAPTCHA',
    text: 'A page you opened loaded its check from there. It shows up in Screen Time, router logs and blockers although you never typed it.',
    steps: ['Leave it alone, it is Google’s own domain.', 'If you block it, forms that need it stop working.'],
    link: ['/blog/what-is-recaptcha-net', 'More about recaptcha.net'],
  },
  {
    id: 'paste',
    label: 'Steps to press keys and paste',
    title: 'This is not reCAPTCHA. Close the page.',
    text: 'A real check never asks you to press Windows+R, open Terminal or paste something. The page has put a harmful command on your clipboard.',
    steps: ['Do not paste. Close the tab.', 'Copy any other text, so the command is off your clipboard.', 'If you already ran it, disconnect from the internet and follow the guide below.'],
    link: ['/blog/fake-captcha-scam', 'What to do if you ran the command'],
  },
]

const picked = ref(SIGHTS[0].id)
const sight = computed(() => SIGHTS.find((s) => s.id === picked.value)!)
</script>

<template>
  <section class="finder" aria-label="Find out which reCAPTCHA you see">
    <fieldset>
      <legend>What do you see?</legend>
      <label v-for="s in SIGHTS" :key="s.id" :class="{ on: s.id === picked }">
        <input v-model="picked" type="radio" name="sight" :value="s.id" /> {{ s.label }}
      </label>
    </fieldset>
    <div class="answer" role="status">
      <p class="name">{{ sight.title }}</p>
      <p>{{ sight.text }}</p>
      <ol>
        <li v-for="step in sight.steps" :key="step">{{ step }}</li>
      </ol>
      <p v-if="sight.link"><a :href="withBase(sight.link[0])">{{ sight.link[1] }}</a></p>
    </div>
  </section>
</template>

<style scoped>
.finder {
  margin: 28px 0;
  padding: 20px;
  border: 1px solid var(--ec-rule-strong);
  background: var(--ec-sheet);
}
fieldset {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0;
  padding: 0;
  border: 0;
}
legend {
  margin-bottom: 10px;
  padding: 0;
  font-weight: 600;
}
label {
  padding: 7px 12px;
  border: 1px solid var(--ec-rule);
  font-size: 16px;
  line-height: 1.4;
  cursor: pointer;
}
label.on {
  border-color: var(--ec-ink);
  background: var(--ec-wash);
}
label:focus-within:has(:focus-visible) {
  outline: 2px solid var(--ec-accent);
  outline-offset: 2px;
}
input {
  position: absolute;
  opacity: 0;
}
.answer {
  margin-top: 18px;
  padding-top: 16px;
  border-top: 1px solid var(--ec-rule);
}
.answer p,
.answer ol {
  margin: 0 0 10px;
}
.answer .name {
  font-weight: 600;
}
.answer > :last-child {
  margin-bottom: 0;
}
</style>
