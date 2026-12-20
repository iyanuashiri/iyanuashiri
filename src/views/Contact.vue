<template>
  <div class="container-inner mx-auto py-16">
    <h1 class="text-3xl font-bold mb-6">Contact</h1>
    <p class="text-lg sm:text-xl mb-8">Want to work together or have any questions?</p>

    <h2 class="font-bold text-2xl mb-6">Send a message</h2>
    <form @submit.prevent="send" class="mb-4 max-w-xl space-y-4">
      <div>
        <label class="block font-bold mb-1" for="name">Name</label>
        <input id="name" v-model="form.name" required placeholder="Your name" autocomplete="name" class="w-full bg-background-form rounded px-4 py-3 border border-border-color-primary shadow outline-none focus:border-green-700" />
      </div>
      <div>
        <label class="block font-bold mb-1" for="email">Your email</label>
        <input id="email" v-model="form.email" type="email" required placeholder="you@example.com" autocomplete="email" class="w-full bg-background-form rounded px-4 py-3 border border-border-color-primary shadow outline-none focus:border-green-700" />
      </div>
      <div>
        <label class="block font-bold mb-1" for="message">Message</label>
        <textarea id="message" v-model="form.message" required rows="5" placeholder="What would you like to work on?" class="w-full bg-background-form rounded px-4 py-3 border border-border-color-primary shadow outline-none focus:border-green-700"></textarea>
      </div>
      <!-- Honeypot: bots fill it, humans don't -->
      <input v-model="form.company" type="text" tabindex="-1" autocomplete="off" class="hidden" aria-hidden="true" />
      <button type="submit" :disabled="status === 'sending'" class="uppercase bg-green-700 text-white rounded text-lg py-3 px-8 tracking-wide shadow hover:bg-green-800 disabled:opacity-60">
        {{ status === 'sending' ? 'Sending…' : 'Send message' }}
      </button>
    </form>
    <p v-if="status === 'sent'" class="text-green-700 font-bold mb-12">Thanks — your message is on its way. I'll get back to you soon.</p>
    <p v-if="status === 'error'" class="text-red-700 font-bold mb-2">Something went wrong sending that. Please try again, or reach me via LinkedIn below.</p>
    <p v-if="status === 'error' && errorDetail" class="text-sm text-copy-secondary mb-12">Detail: {{ errorDetail }}</p>
    <p v-if="status === 'unconfigured'" class="mb-12 text-copy-secondary">Form endpoint not configured yet — set <code>formspreeEndpoint</code> in <code>src/data/site.js</code>.</p>

    <h2 class="font-bold text-2xl mb-6">Work With Me</h2>
    <ul class="space-y-4 text-lg mb-10">
      <li v-for="w in site.workWithMe" :key="w.title" class="checkmark">
        <div class="font-bold">{{ w.title }}</div>
        <div class="text-copy-secondary">{{ w.desc }}</div>
      </li>
    </ul>

    <h2 class="font-bold text-2xl mb-4">Newsletter</h2>
    <p class="text-lg mb-4">{{ site.newsletter.desc }}</p>
    <a :href="site.newsletter.href" target="_blank" rel="noopener" class="uppercase bg-green-700 text-white rounded text-lg py-3 px-8 tracking-wide shadow hover:bg-green-800 inline-block">Subscribe to {{ site.newsletter.name }}</a>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useHead } from '@vueuse/head'
import { site } from '../data/site.js'

useHead({
  title: 'Contact | Iyanuoluwa Ajao',
  meta: [{ name: 'description', content: 'Get in touch about client engineering, senior AI/ML roles, speaking, and advisory.' }],
})

const form = reactive({ name: '', email: '', message: '', company: '' })
const status = ref('idle')
const errorDetail = ref('')

async function send() {
  if (form.company) return // honeypot hit — pretend success
  if (site.formspreeEndpoint.includes('YOUR_FORMSPREE_ID')) {
    status.value = 'unconfigured'
    return
  }
  status.value = 'sending'
  errorDetail.value = ''
  try {
    // FormData = simple request, no CORS preflight, most reliable with Formspree.
    const data = new FormData()
    data.append('name', form.name)
    data.append('email', form.email)
    data.append('_replyto', form.email)
    data.append('_subject', `Website contact from ${form.name}`)
    data.append('message', form.message)
    const res = await fetch(site.formspreeEndpoint, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: data,
    })
    if (!res.ok) {
      let detail = `HTTP ${res.status}`
      try {
        const errJson = await res.json()
        detail = errJson?.errors?.map((e) => e.message).join(', ') || errJson?.error || detail
      } catch {
        /* non-JSON error body */
      }
      throw new Error(detail)
    }
    status.value = 'sent'
    form.name = form.email = form.message = ''
  } catch (e) {
    console.error('Contact form failed:', e)
    errorDetail.value = e instanceof Error ? e.message : String(e)
    status.value = 'error'
  }
}
</script>
