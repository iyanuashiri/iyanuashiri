<template>
  <div class="container-inner mx-auto py-16">
    <h1 class="text-3xl font-bold mb-8">Projects</h1>

    <h2 class="font-bold text-2xl mb-6">Products</h2>
    <ul class="text-lg sm:text-xl space-y-6 mb-12">
      <li v-for="p in site.products" :key="p.name" class="checkmark">
        <div><a :href="p.href" target="_blank" rel="noopener">{{ p.name }}</a></div>
        <div class="text-lg text-gray-600">{{ p.desc }}</div>
      </li>
    </ul>

    <h2 class="font-bold text-2xl mb-6 padding-box">Open Source</h2>
    <ul class="text-lg sm:text-xl space-y-6">
      <li v-for="p in site.openSource" :key="p.name" class="checkmark">
        <div>
          <a v-if="!p.href.startsWith('#')" :href="p.href" target="_blank" rel="noopener">{{ p.name }}</a>
          <span v-else>{{ p.name }} <em class="text-sm font-normal">(TODO: add repo URL)</em></span>
        </div>
        <div class="text-lg text-gray-600">{{ p.desc }}</div>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { useHead } from '@vueuse/head'
import { site } from '../data/site.js'

useHead({
  title: 'Projects | Iyanuoluwa Ajao',
  meta: [{ name: 'description', content: 'Products: Examficient, Wintunity. Open source: Chaperone, StoryForge, DownloadSense, MeetHub.' }],
})
</script>
