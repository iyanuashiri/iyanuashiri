<template>
  <div>
    <div class="hero container-inner mx-auto flex flex-col sm:flex-row justify-between py-16">
      <div class="text-4xl font-bold w-full sm:w-3/5 text-center sm:text-left">
        <div class="leading-tight text-copy-primary">{{ site.heroName }}</div>
        <div class="text-green-700 leading-tight text-2xl mt-2">{{ site.heroRole }}</div>
      </div>
    </div>

    <div class="container-inner mx-auto my-8">
      <p class="text-lg sm:text-xl text-copy-primary">{{ site.bio }}</p>
    </div>

    <div class="container-inner mx-auto my-12">
      <h2 class="font-bold text-2xl mb-6">What I do</h2>
      <div class="grid sm:grid-cols-3 gap-6 mb-12">
        <div v-for="p in site.pillars" :key="p.title" class="p-5 rounded border border-gray-200 bg-background-secondary">
          <div class="font-bold text-lg mb-2">{{ p.title }}</div>
          <div class="text-copy-secondary">{{ p.desc }}</div>
        </div>
      </div>

      <h2 class="font-bold text-2xl mb-6">Technical Stack</h2>
      <div v-for="group in site.stacks" :key="group.label" class="mb-6">
        <h3 class="font-bold text-lg mb-2">{{ group.label }}</h3>
        <div class="flex flex-wrap gap-2">
          <span
            v-for="item in group.items"
            :key="item"
            class="text-sm px-3 py-1 rounded-full bg-background-tertiary text-copy-primary"
          >{{ item }}</span>
        </div>
      </div>
    </div>

    <div class="container-inner mx-auto my-12">
      <h2 class="font-bold text-2xl mb-6">Work With Me</h2>
      <ul class="space-y-4 text-lg">
        <li v-for="w in site.workWithMe" :key="w.title" class="checkmark">
          <div class="font-bold">{{ w.title }}</div>
          <div class="text-copy-secondary">{{ w.desc }}</div>
        </li>
      </ul>
      <div class="mt-6">
        <RouterLink to="/contact" class="font-bold uppercase">Get in touch →</RouterLink>
      </div>
    </div>

    <div class="container-inner mx-auto my-12">
      <h2 class="font-bold text-2xl mb-6">Connect</h2>
      <ul class="flex flex-wrap gap-4 text-lg">
        <li v-for="s in site.socials" :key="s.label">
          <a :href="s.href" target="_blank" rel="noopener">{{ s.label }}</a>
        </li>
      </ul>
    </div>

    <div class="newsletter bg-background-tertiary">
      <div class="container-inner mx-auto py-16 pb-16 text-center">
        <h2 class="text-2xl font-bold mb-4">{{ site.newsletter.name }}</h2>
        <p class="mb-8 text-lg">{{ site.newsletter.desc }}</p>
        <a :href="site.newsletter.href" target="_blank" rel="noopener" class="uppercase bg-green-700 text-white rounded text-lg py-3 px-8 tracking-wide shadow hover:bg-green-800">Subscribe on Substack</a>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useHead } from '@vueuse/head'
import { site } from '../data/site.js'

useHead({
  title: 'Iyanuoluwa Ajao | Senior AI/ML, Full-Stack & Cloud Engineer',
  meta: [{ name: 'description', content: 'Senior AI/ML, Full-Stack and Cloud Engineer with 8+ years shipping eval-driven AI agents, full-stack apps, and AWS cloud systems.' }],
})
</script>
