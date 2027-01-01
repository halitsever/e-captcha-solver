<script setup lang="ts">
import { nextTick, onMounted, ref, watch } from 'vue'
import { draw, KINDS, LEVELS, newCode, verdict, type Kind } from './captcha-code'

const kind = ref<Kind>('letters')
const level = ref(1)
const typed = ref('')
const result = ref<{ right: boolean; text: string } | null>(null)
const right = ref(0)
const tried = ref(0)
const canvas = ref<HTMLCanvasElement>()
const input = ref<HTMLInputElement>()
let code = ''

function renew() {
  code = newCode(kind.value)
  typed.value = ''
  result.value = null
  draw(canvas.value!, code, level.value)
}
async function next() {
  renew()
  await nextTick()
  input.value?.focus()
}
function check() {
  if (!typed.value.trim() || result.value) return
  result.value = verdict(code, typed.value)
  tried.value++
  if (result.value.right) right.value++
}
onMounted(renew)
watch([kind, level], renew)
</script>

<template>
  <section class="cc" aria-label="Try a captcha code">
    <div class="row">
      <div>
        <label for="cc-kind">Characters</label>
        <select id="cc-kind" v-model="kind">
          <option v-for="(one, id) in KINDS" :key="id" :value="id">{{ one.name }}</option>
        </select>
      </div>
      <div>
        <label for="cc-level">How hard</label>
        <select id="cc-level" v-model.number="level">
          <option v-for="(one, i) in LEVELS" :key="one.name" :value="i">{{ one.name }}</option>
        </select>
      </div>
    </div>
    <canvas ref="canvas" width="400" height="100" role="img" aria-label="Captcha image with five characters. It cannot be read aloud, that is the weak point of this kind of captcha."></canvas>
    <form @submit.prevent="result ? next() : check()">
      <label for="cc-answer">Type the code</label>
      <div class="answer">
        <input id="cc-answer" ref="input" v-model="typed" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" :readonly="!!result">
        <button type="submit" class="main" :disabled="!typed.trim()">{{ result ? 'Next one' : 'Check' }}</button>
      </div>
    </form>
    <div role="status">
      <p v-if="result" class="name">{{ result.text }}</p>
      <p v-if="tried">{{ right }} of {{ tried }} solved.</p>
    </div>
    <p class="small"><button type="button" class="link" @click="next">Show another image</button>. The images are drawn in your browser, and solving one unlocks nothing.</p>
  </section>
</template>

<style scoped>
.cc { margin: 28px 0; padding: 20px; border: 1px solid var(--ec-rule-strong); background: var(--ec-sheet); }
.cc p { margin: 0 0 12px; }
.cc .name { font-weight: 600; }
.row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
label { display: block; margin-bottom: 6px; font-weight: 600; font-size: 16px; }
select, input { width: 100%; height: 44px; padding: 0 12px; border: 1px solid var(--ec-rule-strong); border-radius: 0; background: var(--ec-sheet); color: var(--ec-ink); font-size: 16px; }
select { appearance: auto; font-family: inherit; }
input { min-width: 0; font-family: var(--vp-font-family-mono); letter-spacing: 0.15em; }
canvas { display: block; width: 100%; max-width: 400px; height: auto; margin: 18px 0 14px; border: 1px solid var(--ec-rule-strong); }
.answer { display: flex; gap: 10px; margin-bottom: 14px; }
button { min-height: 44px; flex: none; padding: 0 16px; border: 1px solid var(--ec-rule-strong); color: var(--ec-ink); font-size: 16px; }
button.main { border-color: var(--ec-accent); color: var(--ec-accent); font-weight: 600; }
button.link { min-height: 0; padding: 0; border: 0; color: var(--ec-accent); font-size: inherit; text-decoration: underline; }
button:disabled { opacity: 0.55; }
:is(button, select, input):focus-visible { outline: 2px solid var(--ec-accent); outline-offset: 2px; }
.cc .small { margin: 0; font-size: 15px; }
@media (max-width: 480px) { .cc { padding: 14px; } }
</style>
