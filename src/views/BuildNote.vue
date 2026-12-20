<template>
  <div class="container-inner mx-auto py-16">
    <div v-if="note">
      <p class="text-copy-secondary mb-2">
        <RouterLink to="/projects" class="font-normal">Projects</RouterLink>
        <span> / Build notes</span>
      </p>
      <h1 class="text-3xl font-bold mb-2">{{ note.name }}</h1>
      <p class="text-copy-secondary mb-4">{{ note.category }}</p>
      <p class="mb-10 flex flex-wrap gap-x-4 gap-y-2">
        <a
          v-for="l in note.links"
          :key="l.href"
          :href="l.href"
          target="_blank"
          rel="noopener"
        >{{ l.label }} →</a>
      </p>

      <section v-for="s in note.sections" :key="s.heading" class="mb-10">
        <h2 class="font-bold text-2xl mb-4">{{ s.heading }}</h2>
        <p
          v-for="(p, i) in (s.paragraphs || [])"
          :key="i"
          class="text-lg sm:text-xl mb-4"
        >{{ p }}</p>
        <ul v-if="s.bullets" class="space-y-4 text-lg list-disc pl-6">
          <li v-for="(b, i) in s.bullets" :key="i">
            <span class="font-bold">{{ b.lead }}</span>
            {{ b.rest }}
          </li>
        </ul>
      </section>
    </div>
    <div v-else>
      <h1 class="text-3xl font-bold mb-4">Not found</h1>
      <p class="text-lg">No build notes here yet.</p>
      <RouterLink to="/projects" class="font-bold uppercase">Back to Projects →</RouterLink>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useHead } from '@vueuse/head'
import { buildNotes } from '../data/buildNotes.js'

const route = useRoute()
const props = defineProps({ slug: { type: String, default: null } })
const note = computed(() => buildNotes[props.slug || route.params.slug])

useHead({
  title: computed(() =>
    note.value ? `${note.value.name} — Build Notes | Iyanuoluwa Ajao` : 'Build Notes | Iyanuoluwa Ajao',
  ),
  meta: [
    {
      name: 'description',
      content: computed(() =>
        note.value
          ? `${note.value.name}: ${note.value.category}. Problem, decisions, trade-offs, and architecture.`
          : 'Build notes for open-source projects.',
      ),
    },
  ],
})
</script>
