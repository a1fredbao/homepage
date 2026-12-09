<script setup lang="ts">
import AboutMe from '../components/AboutMe.vue'
import EditorialHero from '../components/EditorialHero.vue'
import FeaturedProject from '../components/FeaturedProject.vue'
import JournalSection from '../components/JournalSection.vue'
import PlayerSection from '../components/PlayerSection.vue'
import ProjectIndex from '../components/ProjectIndex.vue'
import type { Locale } from '../content/site'

defineProps<{ locale: Locale }>()
</script>
<template>
  <main id="top">
    <EditorialHero :locale="locale" /><FeaturedProject :locale="locale" /><ProjectIndex
      :locale="locale"
    /><AboutMe :locale="locale" /><PlayerSection :locale="locale" /><JournalSection
      :locale="locale"
    />
  </main>
</template>
