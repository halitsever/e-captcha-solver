<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import { judge, plan, type Device, type Network, type Others } from './unusual'

const DEVICES: [Device, string][] = [['iphone', 'iPhone or iPad'], ['android', 'Android'], ['mac', 'Mac'], ['pc', 'Windows or other']]
const NETWORKS: [Network, string][] = [['home', 'Home Wi-Fi or cable'], ['mobile', 'Mobile data'], ['shared', 'Work, school or public']]
const OTHERS: [Others, string][] = [['one', 'No, only here'], ['all', 'Yes'], ['unsure', 'Not sure']]

const device = ref<Device>('iphone')
const network = ref<Network>('home')
const others = ref<Others>('unsure')
const address = ref('')
const result = computed(() => plan(device.value, network.value, others.value))
const verdict = computed(() => (address.value.trim() ? judge(address.value) : null))
</script>

<template>
  <section class="ut" aria-label="Find the cause of the unusual traffic message">
    <fieldset>
      <legend>Your device</legend>
      <label v-for="[id, label] in DEVICES" :key="id" :class="{ on: id === device }"><input v-model="device" type="radio" name="ut-device" :value="id" /> {{ label }}</label>
    </fieldset>
    <fieldset>
      <legend>How are you online?</legend>
      <label v-for="[id, label] in NETWORKS" :key="id" :class="{ on: id === network }"><input v-model="network" type="radio" name="ut-network" :value="id" /> {{ label }}</label>
    </fieldset>
    <fieldset>
      <legend>Does it also happen on other devices there?</legend>
      <label v-for="[id, label] in OTHERS" :key="id" :class="{ on: id === others }"><input v-model="others" type="radio" name="ut-others" :value="id" /> {{ label }}</label>
    </fieldset>
    <div class="answer" role="status">
      <p class="name">{{ result.cause }}</p>
      <p>Try these in order and search again after each one:</p>
      <ol>
        <li v-for="step in result.steps" :key="step">{{ step }}</li>
      </ol>
    </div>
    <div class="answer">
      <label class="field" for="ut-address">Is the page real? Paste its address</label>
      <input id="ut-address" v-model="address" class="text" type="text" inputmode="url" spellcheck="false" autocapitalize="off" autocomplete="off" placeholder="https://www.google.com/sorry/index" />
      <p v-if="verdict" class="verdict" role="status">
        <template v-if="verdict === 'google'"><b>This is a google.com address.</b> The check on it is Google’s own.</template>
        <template v-else-if="verdict === 'country'"><b>This looks like one of Google’s country addresses.</b> To be sure, open google.com yourself and search again.</template>
        <template v-else-if="verdict === 'fake'"><b>This is not a Google address.</b> Another site shows this check. If it wants you to press keys, paste something or install a file, close it: <a :href="withBase('/blog/fake-captcha-scam')">how the fake captcha scam works</a>.</template>
        <template v-else>Copy the whole address from the address bar, starting with https://.</template>
      </p>
      <p class="small">The address is checked in this page and not sent anywhere.</p>
    </div>
  </section>
</template>

<style scoped>
.ut { margin: 28px 0; padding: 20px; border: 1px solid var(--ec-rule-strong); background: var(--ec-sheet); }
fieldset { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 18px; padding: 0; border: 0; }
legend { margin-bottom: 8px; padding: 0; font-weight: 600; }
fieldset label { padding: 7px 12px; border: 1px solid var(--ec-rule); font-size: 16px; line-height: 1.4; cursor: pointer; }
fieldset label.on { border-color: var(--ec-ink); background: var(--ec-wash); }
fieldset label:focus-within:has(:focus-visible) { outline: 2px solid var(--ec-accent); outline-offset: 2px; }
fieldset input { position: absolute; opacity: 0; }
.answer { padding-top: 16px; border-top: 1px solid var(--ec-rule); }
.answer + .answer { margin-top: 18px; }
.answer p, .answer ol { margin: 0 0 10px; }
.answer .name, .field { font-weight: 600; }
.field { display: block; margin-bottom: 8px; }
.text { width: 100%; padding: 9px 12px; border: 1px solid var(--ec-rule-strong); background: var(--ec-sheet); color: var(--ec-ink); font-family: var(--vp-font-family-mono); font-size: 16px; }
.text:focus-visible { outline: 2px solid var(--ec-accent); outline-offset: 2px; }
.answer .verdict { margin-top: 12px; }
.answer .small { margin: 10px 0 0; font-size: 15px; }
</style>
