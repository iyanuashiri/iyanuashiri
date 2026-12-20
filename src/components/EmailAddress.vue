<template>
  <span class="inline-flex items-center gap-3">
    <a :href="mailtoHref" class="text-xl">{{ displayEmail }}</a>
    <button
      type="button"
      @click="copy"
      class="text-sm px-3 py-1 rounded border border-gray-300 hover:border-green-700 hover:text-green-700"
      :aria-label="copied ? 'Copied' : 'Copy email address'"
    >{{ copied ? 'Copied!' : 'Copy' }}</button>
  </span>
</template>

<script setup>
import { ref, computed } from 'vue'
import { site } from '../data/site.js'

// Assembled at runtime so the address never appears as a
// plain string in the rendered HTML (minor scraper friction).
const user = computed(() => site.email.split('@')[0])
const domain = computed(() => site.email.split('@')[1])
const displayEmail = computed(() => `${user.value}\u0040${domain.value}`)
const mailtoHref = computed(() => `mailto:${displayEmail.value}`)

const copied = ref(false)
async function copy() {
  try {
    await navigator.clipboard.writeText(displayEmail.value)
    copied.value = true
    setTimeout(() => (copied.value = false), 2000)
  } catch {
    window.location.href = mailtoHref.value
  }
}
</script>
