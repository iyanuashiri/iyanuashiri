<template>
  <div class="container-inner mx-auto py-16">
    <h1 class="text-3xl font-bold mb-4">Writing</h1>
    <p class="text-lg mb-8">
      <a :href="site.newsletter.href" target="_blank" rel="noopener">{{ site.newsletter.name }}</a>
      — {{ site.newsletter.desc }}
    </p>

    <ul class="text-lg sm:text-xl space-y-6">
      <li v-for="w in site.writing" :key="w.label" class="checkmark">
        <div>
          <a v-if="w.href" :href="w.href" target="_blank" rel="noopener">{{ w.label }}</a>
          <span v-else>{{ w.label }}</span>
        </div>
        <div class="text-lg text-gray-600">{{ w.desc }}</div>
        <div v-if="w.rss" class="text-base">
          <a :href="w.rss" target="_blank" rel="noopener" class="font-normal">RSS feed →</a>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { useHead } from '@vueuse/head'
import { site } from '../data/site.js'

useHead({
  title: 'Writing | Iyanuoluwa Ajao',
  meta: [{ name: 'description', content: 'The Rise of AI Newsletter, DZone, AWS Builder Center, Hashnode, Medium, and personal Substack.' }],
})
</script>
