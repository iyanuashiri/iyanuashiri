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
        <div v-if="s.href" class="mt-1">
          <a :href="s.href" target="_blank" rel="noopener" class="font-normal text-base">Watch →</a>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { site } from '../data/site.js'
</script>
