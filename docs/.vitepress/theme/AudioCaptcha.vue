<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { check, LANGUAGES, newDigits, noise } from './audio-captcha'

const LEVELS: [string, number][] = [['None', 0], ['Some', 0.25], ['A lot', 0.8]]
const level = ref(1)
const lang = ref('en')
const langs = ref<[string, string][]>([LANGUAGES[0]])
const plays = ref(0)
const playing = ref(false)
const typed = ref('')
const result = ref('')
const problem = ref('')
const input = ref<HTMLInputElement>()

let digits = ''
let run = 0
let audio: AudioContext | null = null
let hiss: AudioBufferSourceNode | null = null

const voices = () => window.speechSynthesis?.getVoices() ?? []
function readVoices() {
  const found = LANGUAGES.filter(([id]) => voices().some((v) => v.lang.toLowerCase().startsWith(id)))
  if (found.length) langs.value = found
}

onMounted(() => {
  readVoices()
  window.speechSynthesis?.addEventListener?.('voiceschanged', readVoices)
})
onBeforeUnmount(() => {
  window.speechSynthesis?.removeEventListener?.('voiceschanged', readVoices)
  stop()
  audio?.close()
})

function stop() {
  run++
  window.speechSynthesis?.cancel()
  hiss?.stop()
  hiss = null
  playing.value = false
}

function startNoise(volume: number) {
  if (!volume || !window.AudioContext) return
  audio ??= new AudioContext()
  audio.resume()
  const gain = audio.createGain()
  gain.gain.value = volume
  hiss = audio.createBufferSource()
  hiss.buffer = noise(audio)
  hiss.loop = true
  hiss.connect(gain).connect(audio.destination)
  hiss.start()
}

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms))

/** Resolves when the digit is spoken. Some browsers never report the end, so it also gives up after 4 seconds. */
function say(digit: string): Promise<boolean> {
  return new Promise((done) => {
    const line = new SpeechSynthesisUtterance(digit)
    line.lang = lang.value
    line.voice = voices().find((v) => v.lang.toLowerCase().startsWith(lang.value)) ?? null
    line.rate = 0.9
    line.onend = () => done(true)
    line.onerror = () => done(false)
    window.speechSynthesis.speak(line)
    setTimeout(() => done(true), 4000)
  })
}

async function play() {
  stop()
  problem.value = ''
  if (!window.speechSynthesis) {
    problem.value = 'This browser has no built-in voice, so it cannot play the clip.'
    return
  }
  digits ||= newDigits()
  const mine = run
  plays.value++
  playing.value = true
  input.value?.focus()
  startNoise(LEVELS[level.value][1])
  await wait(500)
  for (const digit of digits) {
    if (run !== mine) return
    const spoken = await say(digit)
    if (run !== mine) return
    if (!spoken) {
      stop()
      problem.value = 'Your browser could not speak the digits. Try another voice language or another browser.'
      return
    }
    await wait(250)
  }
  if (run === mine) stop()
}

function submit() {
  if (!digits) return
  stop()
  result.value = check(digits, typed.value)
}

function renew() {
  stop()
  digits = ''
  typed.value = ''
  result.value = ''
  plays.value = 0
  play()
}
</script>

<template>
  <section class="ac" aria-label="Try an audio captcha">
    <p class="name">Try one: type the six digits you hear</p>
    <div class="row">
      <div>
        <label for="ac-noise">Background noise</label>
        <select id="ac-noise" v-model.number="level" :disabled="playing">
          <option v-for="([name], i) in LEVELS" :key="name" :value="i">{{ name }}</option>
        </select>
      </div>
      <div>
        <label for="ac-lang">Voice language</label>
        <select id="ac-lang" v-model="lang" :disabled="playing">
          <option v-for="[id, name] in langs" :key="id" :value="id">{{ name }}</option>
        </select>
      </div>
    </div>
    <div class="buttons">
      <button v-if="playing" type="button" @click="stop">Stop</button>
      <button v-else type="button" class="main" @click="play">{{ plays ? 'Play again' : 'Play the clip' }}</button>
      <button v-if="plays" type="button" @click="renew">New digits</button>
    </div>
    <form @submit.prevent="submit">
      <label for="ac-answer">What did you hear?</label>
      <div class="answer">
        <input id="ac-answer" ref="input" v-model="typed" type="text" inputmode="numeric" autocomplete="off">
        <button type="submit" :disabled="!plays || !typed.trim()">Check</button>
      </div>
    </form>
    <p v-if="result" class="name" role="status">{{ result }} You played it {{ plays }} {{ plays === 1 ? 'time' : 'times' }}.</p>
    <p v-if="problem" class="name" role="alert">{{ problem }}</p>
    <p class="small">Turn your volume down first if you use headphones. The clip is made in your browser with its own voice. It does not come from a captcha service, and solving it unlocks nothing.</p>
  </section>
</template>

<style scoped>
.ac { margin: 28px 0; padding: 20px; border: 1px solid var(--ec-rule-strong); background: var(--ec-sheet); }
.ac p { margin: 0 0 14px; }
.ac .name { font-weight: 600; }
.row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
label { display: block; margin-bottom: 6px; font-weight: 600; font-size: 16px; }
select, input { width: 100%; height: 44px; padding: 0 12px; border: 1px solid var(--ec-rule-strong); border-radius: 0; background: var(--ec-sheet); color: var(--ec-ink); font-size: 16px; }
select { appearance: auto; font-family: inherit; }
input { min-width: 0; font-family: var(--vp-font-family-mono); letter-spacing: 0.15em; }
.buttons { display: flex; flex-wrap: wrap; gap: 10px; margin: 16px 0; }
button { min-height: 44px; padding: 0 16px; border: 1px solid var(--ec-rule-strong); color: var(--ec-ink); font-size: 16px; }
button.main { border-color: var(--ec-accent); color: var(--ec-accent); font-weight: 600; }
button:disabled, select:disabled { opacity: 0.55; }
.answer { display: flex; gap: 10px; margin-bottom: 16px; }
:is(button, select, input):focus-visible { outline: 2px solid var(--ec-accent); outline-offset: 2px; }
.ac .small { margin: 0; font-size: 15px; }
@media (max-width: 480px) { .ac { padding: 14px; } }
</style>
