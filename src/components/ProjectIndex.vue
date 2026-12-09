<script setup lang="ts">
import { computed } from 'vue'
import { type Locale, projects } from '../content/site'
import { messages } from '../i18n/copy'
import ArrowIcon from './ArrowIcon.vue'

const props = defineProps<{ locale: Locale }>()
const text = computed(() => messages[props.locale])
const moreProjects = projects.filter((project) => project.id !== 'cph-ng')
</script>

<template>
  <section id="projects" class="section projects-section" aria-labelledby="projects-title">
    <div class="wrap">
      <div class="section-heading">
        <h2 id="projects-title">{{ text.otherWork }}</h2>
        <p>{{ text.projectIntro }}</p>
      </div>
      <div class="project-index">
        <component
          :is="project.href ? 'a' : 'article'"
          v-for="project in moreProjects"
          :key="project.id"
          :href="project.href"
          :target="project.href ? '_blank' : undefined"
          :rel="project.href ? 'noopener noreferrer' : undefined"
          class="project-row"
          :class="{ 'is-planned': project.status === 'planned' }"
        >
          <div class="project-row-title">
            <h3>{{ project.name }}</h3>
            <span v-if="project.status === 'planned'" class="planned-label">{{
              text.planned
            }}</span>
          </div>
          <p>{{ project.description[locale] }}</p>
          <div class="project-row-meta">
            <span>{{ project.tags.slice(0, 2).join(' / ') }}</span><ArrowIcon
              v-if="project.href"
            /><span v-else class="planned-dash" aria-hidden="true">—</span>
          </div>
        </component>
      </div>
    </div>
  </section>
</template>
