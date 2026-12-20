<template>
  <div class="container-inner mx-auto py-16">
    <h1 class="text-3xl font-bold mb-6">Contact</h1>
    <p class="text-lg sm:text-xl mb-8">Want to work together or have any questions?</p>

    <div class="mb-10">
      <EmailAddress />
    </div>

    <h2 class="font-bold text-2xl mb-6">Send a message</h2>
    <form @submit.prevent="compose" class="mb-12 max-w-xl space-y-4">
      <div>
        <label class="block font-bold mb-1" for="name">Name</label>
        <input id="name" v-model="form.name" required placeholder="Your name" class="w-full bg-background-form rounded px-4 py-3 border border-border-color-primary shadow outline-none focus:border-green-700" />
      </div>
      <div>
        <label class="block font-bold mb-1" for="email">Your email</label>
        <input id="email" v-model="form.email" type="email" required placeholder="you@example.com" class="w-full bg-background-form rounded px-4 py-3 border border-border-color-primary shadow outline-none focus:border-green-700" />
      </div>
      <div>
        <label class="block font-bold mb-1" for="message">Message</label>
        <textarea id="message" v-model="form.message" required rows="5" placeholder="What would you like to work on?" class="w-full bg-background-form rounded px-4 py-3 border border-border-color-primary shadow outline-none focus:border-green-700"></textarea>
      </div>
      <button type="submit" class="uppercase bg-green-700 text-white rounded text-lg py-3 px-8 tracking-wide shadow hover:bg-green-800">Open in email app</button>
      <p class="text-sm text-copy-secondary">No backend — this composes an email to me with your message. To get a hosted form later, point this at a Formspree endpoint.</p>
    </form>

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
import { reactive } from 'vue'
import { site } from '../data/site.js'
import EmailAddress from '../components/EmailAddress.vue'

const form = reactive({ name: '', email: '', message: '' })

function compose() {
  const subject = encodeURIComponent(`Website contact from ${form.name}`)
  const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
  window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
}
</script>
