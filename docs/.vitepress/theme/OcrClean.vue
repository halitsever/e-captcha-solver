<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { PSM, clean, python, toGray, type Settings } from './ocr-clean'

const MOST = 8_000_000
const s = reactive<Settings>({ scale: 2, blur: true, method: 'adaptive', block: 41, c: 15, invert: false, psm: 6 })
const name = ref('Our example: a receipt with a shadow')
const size = ref('')
const light = ref(255)
const level = ref(0)
const smaller = ref(false)
const error = ref('')
const copied = ref('')
const over = ref(false)
const before = ref<HTMLCanvasElement>()
const after = ref<HTMLCanvasElement>()
let picture: CanvasImageSource | null = null
let w = 0
let h = 0
let turn = 0
let timer = 0

const code = computed(() => python(s))

function draw() {
  if (!picture || !before.value || !after.value) return
  const shrink = Math.min(1, Math.sqrt(MOST / (w * h * s.scale * s.scale)))
  smaller.value = shrink < 1
  const cw = Math.max(1, Math.round(w * s.scale * shrink))
  const ch = Math.max(1, Math.round(h * s.scale * shrink))
  const a = before.value
  a.width = cw
  a.height = ch
  const g = a.getContext('2d', { willReadFrequently: true })!
  g.fillStyle = '#fff'
  g.fillRect(0, 0, cw, ch)
  g.imageSmoothingQuality = 'high'
  g.drawImage(picture, 0, 0, cw, ch)
  const block = Math.max(3, Math.round((s.block * shrink - 1) / 2) * 2 + 1)
  const done = clean(toGray(g.getImageData(0, 0, cw, ch).data, cw, ch), { ...s, block })
  const b = after.value
  b.width = cw
  b.height = ch
  const out = new ImageData(cw, ch)
  for (let i = 0, p = 0; i < done.img.data.length; i++, p += 4) {
    out.data[p] = out.data[p + 1] = out.data[p + 2] = done.img.data[i]
    out.data[p + 3] = 255
  }
  b.getContext('2d')!.putImageData(out, 0, 0)
  light.value = done.light
  level.value = done.level
  size.value = `${w * s.scale} x ${h * s.scale} pixels`
}

/** A receipt with a shadow on one side and some dust, drawn here so nobody needs a file to try it. */
function example() {
  const c = document.createElement('canvas')
  c.width = 420
  c.height = 300
  const g = c.getContext('2d')!
  g.fillStyle = '#f4f1e8'
  g.fillRect(0, 0, 420, 300)
  g.fillStyle = '#33302c'
  g.font = '20px "Courier New", monospace'
  const rows = [['CORNER BAKERY', ''], ['12 Mill Street', ''], ['', ''], ['2 x Rye bread', '7.80'], ['1 x Oat milk', '2.35'], ['3 x Plum cake', '11.40'], ['', ''], ['TOTAL', '21.55']]
  rows.forEach(([left, right], i) => {
    g.fillText(left, 40, 50 + i * 30)
    g.fillText(right, 310, 50 + i * 30)
  })
  const shade = g.createLinearGradient(90, 0, 420, 260)
  shade.addColorStop(0, 'rgb(40 34 26 / 0)')
  shade.addColorStop(1, 'rgb(40 34 26 / 0.8)')
  g.fillStyle = shade
  g.fillRect(0, 0, 420, 300)
  let seed = 7
  const next = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  g.fillStyle = 'rgb(20 18 15 / 0.55)'
  for (let i = 0; i < 160; i++) g.fillRect(next() * 420, next() * 300, 1, 1)
  return c
}

async function load(file: File) {
  const mine = ++turn
  const url = URL.createObjectURL(file)
  const img = new Image()
  img.src = url
  try {
    await img.decode()
    if (mine !== turn) return
    picture = img
    w = img.naturalWidth
    h = img.naturalHeight
    if (!w || !h) throw new Error('no size')
    name.value = file.name || 'Pasted image'
    error.value = ''
    draw()
  } catch {
    if (mine === turn) error.value = 'This browser cannot open that file as an image.'
  } finally {
    URL.revokeObjectURL(url)
  }
}
function pick(event: Event) {
  const input = event.target as HTMLInputElement
  if (input.files?.[0]) load(input.files[0])
  input.value = ''
}
function drop(event: DragEvent) {
  over.value = false
  if (event.dataTransfer?.files[0]) load(event.dataTransfer.files[0])
}
function paste(event: ClipboardEvent) {
  const file = [...(event.clipboardData?.files ?? [])].find((one) => one.type.startsWith('image/'))
  if (!file) return
  event.preventDefault()
  load(file)
}
async function copy() {
  try {
    await navigator.clipboard.writeText(code.value)
    copied.value = 'Copied'
  } catch {
    copied.value = 'Select the code and copy it by hand'
  }
  setTimeout(() => (copied.value = ''), 2500)
}

watch(s, () => {
  clearTimeout(timer)
  timer = window.setTimeout(draw, 60)
})
onMounted(() => {
  const c = example()
  picture = c
  w = c.width
  h = c.height
  draw()
  window.addEventListener('paste', paste)
})
onBeforeUnmount(() => {
  clearTimeout(timer)
  window.removeEventListener('paste', paste)
})
</script>

<template>
  <section class="oc" :class="{ over }" aria-label="Clean an image for OCR" @dragover.prevent="over = true" @dragleave="over = false" @drop.prevent="drop">
    <p class="top">
      <label class="pick"><input type="file" accept="image/*" @change="pick" />Use your image</label>
      <span>or paste or drop one. It stays in this page.</span>
    </p>
    <p v-if="error" role="alert">{{ error }}</p>
    <div class="pair">
      <figure><canvas ref="before" role="img" :aria-label="`Before: ${name}`"></canvas><figcaption>{{ name }}</figcaption></figure>
      <figure><canvas ref="after" role="img" aria-label="After the OpenCV steps"></canvas><figcaption>What Tesseract gets<template v-if="size">, {{ size }}</template></figcaption></figure>
    </div>
    <p v-if="light < 110" class="hint" role="status">Most of the result is dark. Tesseract 4 and later want dark text on a light background, so try <button type="button" @click="s.invert = !s.invert">{{ s.invert ? 'turning Invert off' : 'Invert' }}</button>.</p>
    <p v-if="smaller" class="hint">The preview is smaller than the real result, to keep the page fast.</p>
    <div class="fields">
      <label>Enlarge
        <select v-model.number="s.scale"><option :value="1">No</option><option :value="2">2 times</option><option :value="3">3 times</option><option :value="4">4 times</option></select>
      </label>
      <label>Black and white
        <select v-model="s.method"><option value="adaptive">Adaptive (shadows)</option><option value="otsu">Otsu (even light)</option><option value="none">Keep gray</option></select>
      </label>
      <label>What is in the image
        <select v-model.number="s.psm"><option v-for="[id, label] in PSM" :key="id" :value="id">{{ label }}</option></select>
      </label>
    </div>
    <div v-if="s.method === 'adaptive'" class="fields">
      <label>Block size: {{ s.block }}<input v-model.number="s.block" type="range" min="3" max="151" step="2" /></label>
      <label>C: {{ s.c }}<input v-model.number="s.c" type="range" min="0" max="40" step="1" /></label>
    </div>
    <p v-else-if="s.method === 'otsu'" class="hint">Otsu chose {{ level }}. Everything above it turns white.</p>
    <p class="checks">
      <label><input v-model="s.blur" type="checkbox" /> Remove specks</label>
      <label><input v-model="s.invert" type="checkbox" /> Invert</label>
    </p>
    <div class="code">
      <pre tabindex="0"><code>{{ code }}</code></pre>
      <p><button type="button" class="copy" @click="copy">Copy the code</button> <span role="status">{{ copied }}</span></p>
    </div>
  </section>
</template>

<style scoped>
.oc { margin: 28px 0; padding: 20px; border: 1px solid var(--ec-rule-strong); background: var(--ec-sheet); }
.oc.over { background: var(--ec-wash); }
.oc p { margin: 0 0 14px; }
.top { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 14px; font-size: 16px; }
.pick { position: relative; padding: 8px 14px; background: var(--ec-ink); color: var(--ec-sheet); font-weight: 500; cursor: pointer; }
.pick input { position: absolute; inset: 0; width: 100%; opacity: 0; cursor: pointer; }
.pick:focus-within, .oc :is(select, button, pre, input):focus-visible { outline: 2px solid var(--ec-accent); outline-offset: 2px; }
.pair { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 14px; }
figure { margin: 0; min-width: 0; }
canvas { display: block; max-width: 100%; max-height: 60vh; height: auto; border: 1px solid var(--ec-rule); }
figcaption { margin-top: 6px; font-size: 15px; line-height: 1.4; color: var(--ec-ink-2); overflow-wrap: anywhere; }
.fields { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 12px; margin-bottom: 14px; }
.fields label { font-size: 16px; font-weight: 600; }
.fields select { display: block; width: 100%; margin-top: 4px; padding: 8px 10px; border: 1px solid var(--ec-rule-strong); border-radius: 0; background: var(--ec-sheet); color: var(--ec-ink); font: inherit; font-weight: 400; appearance: auto; }
.fields input { display: block; width: 100%; margin-top: 8px; accent-color: var(--ec-accent); }
.checks { display: flex; flex-wrap: wrap; gap: 6px 22px; }
.checks input { accent-color: var(--ec-accent); }
.hint { font-size: 16px; }
.hint button { color: var(--ec-accent); text-decoration: underline; }
.code pre { margin: 0 0 12px; padding: 14px; overflow-x: auto; background: var(--ec-wash); font-size: 14px; line-height: 1.55; }
.code code { padding: 0; background: none; color: var(--ec-ink); font-size: inherit; }
.code p { margin: 0; }
.copy { padding: 7px 14px; border: 1px solid var(--ec-rule-strong); font-weight: 500; }
@media (max-width: 560px) { .oc { padding: 14px; } .pair { grid-template-columns: 1fr; } }
</style>
