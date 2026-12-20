<template>
  <div class="container-inner mx-auto py-16">
    <h1 class="text-3xl font-bold mb-8">Speaking</h1>
    <ul class="space-y-8">
      <li v-for="s in site.speaking" :key="s.title" class="checkmark">
        <div class="font-bold text-lg">
          <a v-if="s.href" :href="s.href" target="_blank" rel="noopener">{{ s.title }}</a>
          <span v-else>{{ s.title }}</span>
        </div>
        <div class="text-gray-600">{{ s.event }}</div>
        <div v-if="s.href || s.links" class="mt-1 flex flex-wrap gap-4">
          <a v-if="s.href && !s.links" :href="s.href" target="_blank" rel="noopener" class="font-normal text-base">Watch →</a>
          <a v-if="s.href && s.links" :href="s.href" target="_blank" rel="noopener" class="font-normal text-base">Event →</a>
          <a v-for="l in (s.links || [])" :key="l.href" :href="l.href" target="_blank" rel="noopener" class="font-normal text-base">{{ l.label }} →</a>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { useHead } from '@vueuse/head'
import { site } from '../data/site.js'

useHead({
  title: 'Speaking | Iyanuoluwa Ajao',
  meta: [{ name: 'description', content: 'Selected talks: O’Reilly, Responsible Tech Forum, AWS Gatherings, Conf42, PyCon Nigeria.' }],
})
</script>
