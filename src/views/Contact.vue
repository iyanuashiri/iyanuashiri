<template>
  <div class="container-inner mx-auto py-16">
    <h1 class="text-3xl font-bold mb-6">Contact</h1>
    <p class="text-lg sm:text-xl mb-8">Want to work together or have any questions?</p>

    <div class="mb-10">
      <a :href="`mailto:${site.email}`" class="text-xl">{{ site.email }}</a>
    </div>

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
import { site } from '../data/site.js'
</script>
