<script setup lang="ts">
import { computed, ref } from 'vue'
import { DID, read, STEPS, type Did } from './fake-captcha'

const EXAMPLE = 'mshta https://example.com/check # I am not a robot: Verification ID 1234'
const did = ref<Did>('saw')
const text = ref('')
const reading = computed(() => (text.value.trim() ? read(text.value) : null))
</script>

<template>
  <section class="fc" aria-label="What to do after a fake captcha">
    <label class="field" for="fc-did">How far did you get?</label>
    <select id="fc-did" v-model="did">
      <option v-for="[id, name] in DID" :key="id" :value="id">{{ name }}</option>
    </select>
    <div class="answer" role="status">
      <p class="name">{{ STEPS[did].result }}</p>
      <ol>
        <li v-for="step in STEPS[did].steps" :key="step">{{ step }}</li>
      </ol>
    </div>
    <label class="field second" for="fc-text">What did it put on your clipboard?</label>
    <textarea id="fc-text" v-model="text" rows="3" spellcheck="false" autocapitalize="off" autocomplete="off" placeholder="Paste it here. This box only reads the text."></textarea>
    <p class="small">Nothing you paste here runs or leaves this page. <button v-if="!text" type="button" @click="text = EXAMPLE">Show an example</button><button v-else type="button" @click="text = ''">Clear</button></p>
    <div v-if="reading" class="answer" role="status">
      <p class="name">{{ reading.title }}</p>
      <dl v-if="reading.parts.length">
        <template v-for="part in reading.parts" :key="part.name">
          <dt>{{ part.name }}</dt>
          <dd>{{ part.meaning }}</dd>
        </template>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.fc { margin: 28px 0; padding: 20px; border: 1px solid var(--ec-rule-strong); background: var(--ec-sheet); }
.field { display: block; margin-bottom: 8px; font-weight: 600; }
.second { margin-top: 22px; padding-top: 18px; border-top: 1px solid var(--ec-rule); }
select, textarea { width: 100%; padding: 9px 12px; border: 1px solid var(--ec-rule-strong); border-radius: 0; background: var(--ec-sheet); color: var(--ec-ink); font-size: 16px; }
select { appearance: auto; font-family: inherit; }
textarea { display: block; resize: vertical; font-family: var(--vp-font-family-mono); line-height: 1.5; }
select:focus-visible, textarea:focus-visible, .small button:focus-visible { outline: 2px solid var(--ec-accent); outline-offset: 2px; }
.answer { margin-top: 16px; }
.answer p, .answer ol { margin: 0 0 10px; }
.answer .name { font-weight: 600; }
dl { margin: 0; }
dt { font-weight: 600; overflow-wrap: anywhere; }
dd { margin: 0 0 10px; overflow-wrap: anywhere; }
.small { margin: 10px 0 0; font-size: 15px; }
.small button { color: var(--ec-accent); text-decoration: underline; }
</style>
