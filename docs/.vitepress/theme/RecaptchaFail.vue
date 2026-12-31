<script setup lang="ts">
import { computed, ref } from 'vue'
import { read, SEEN, VISITOR, type Seen } from './recaptcha-fail'

const EXAMPLE = '{ "success": false, "error-codes": ["timeout-or-duplicate"] }'
const role = ref<'visitor' | 'site'>('visitor')
const seen = ref<Seen>('form')
const text = ref('')
const answer = computed(() => (text.value.trim() ? read(text.value) : null))
</script>

<template>
  <section class="rf" aria-label="Find out why reCAPTCHA failed">
    <fieldset>
      <legend>Who are you?</legend>
      <label :class="{ on: role === 'visitor' }"><input v-model="role" type="radio" name="rf-role" value="visitor" /> I am filling in a form</label>
      <label :class="{ on: role === 'site' }"><input v-model="role" type="radio" name="rf-role" value="site" /> I run the site</label>
    </fieldset>
    <template v-if="role === 'visitor'">
      <label class="field" for="rf-seen">What do you see?</label>
      <select id="rf-seen" v-model="seen">
        <option v-for="[id, name] in SEEN" :key="id" :value="id">{{ name }}</option>
      </select>
      <div class="answer" role="status">
        <p class="name">{{ VISITOR[seen].cause }}</p>
        <ol>
          <li v-for="step in VISITOR[seen].steps" :key="step">{{ step }}</li>
        </ol>
      </div>
    </template>
    <template v-else>
      <label class="field" for="rf-text">Paste Google’s answer or the message in the box</label>
      <textarea id="rf-text" v-model="text" rows="4" spellcheck="false" autocapitalize="off" autocomplete="off" :placeholder="EXAMPLE"></textarea>
      <p class="small">Leave your secret key out. The text stays in this page. <button v-if="!text" type="button" @click="text = EXAMPLE">Try an example</button></p>
      <div v-if="answer" class="answer" role="status">
        <div v-for="reason in answer.reasons" :key="reason.name" class="reason">
          <p><code>{{ reason.name }}</code></p>
          <p class="name">{{ reason.meaning }}</p>
          <p>{{ reason.fix }}</p>
        </div>
        <p v-if="answer.note">{{ answer.note }}</p>
      </div>
    </template>
  </section>
</template>

<style scoped>
.rf { margin: 28px 0; padding: 20px; border: 1px solid var(--ec-rule-strong); background: var(--ec-sheet); }
fieldset { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 18px; padding: 0; border: 0; }
legend { margin-bottom: 8px; padding: 0; font-weight: 600; }
fieldset label { padding: 7px 12px; border: 1px solid var(--ec-rule); font-size: 16px; line-height: 1.4; cursor: pointer; }
fieldset label.on { border-color: var(--ec-ink); background: var(--ec-wash); }
fieldset label:focus-within:has(:focus-visible) { outline: 2px solid var(--ec-accent); outline-offset: 2px; }
fieldset input { position: absolute; opacity: 0; }
.field { display: block; margin-bottom: 8px; font-weight: 600; }
select, textarea { width: 100%; padding: 9px 12px; border: 1px solid var(--ec-rule-strong); border-radius: 0; background: var(--ec-sheet); color: var(--ec-ink); font-size: 16px; }
select { appearance: auto; font-family: inherit; }
textarea { display: block; resize: vertical; font-family: var(--vp-font-family-mono); font-size: 16px; line-height: 1.5; }
select:focus-visible, textarea:focus-visible, .small button:focus-visible { outline: 2px solid var(--ec-accent); outline-offset: 2px; }
.answer { margin-top: 18px; padding-top: 16px; border-top: 1px solid var(--ec-rule); }
.answer p, .answer ol { margin: 0 0 10px; }
.answer .name { font-weight: 600; }
.reason + .reason { margin-top: 16px; }
.small { margin: 10px 0 0; font-size: 15px; }
.small button { color: var(--ec-accent); text-decoration: underline; }
</style>
