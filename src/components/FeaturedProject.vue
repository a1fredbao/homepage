<script setup lang="ts">
import { computed } from 'vue'
import { type Locale, siteLinks } from '../content/site'
import { messages } from '../i18n/copy'
import ArrowIcon from './ArrowIcon.vue'
import ProjectIllustration from './ProjectIllustration.vue'

const props = defineProps<{ locale: Locale }>()
const text = computed(() => messages[props.locale])
</script>

<template>
  <section id="work" class="section featured-section" aria-labelledby="work-title">
    <div class="wrap">
      <div class="section-heading">
        <h2 id="work-title">{{ text.featured }}<span class="heading-period">.</span></h2>
        <p>{{ text.featuredAside }}</p>
      </div>
      <div class="featured-layout">
        <div class="featured-copy">
          <span class="project-role"
            ><span class="status-square" aria-hidden="true"></span>{{ text.cphRole }}</span
          >
          <h3>CPH-NG</h3>
          <p class="feature-lead">{{ text.cphLead }}</p>
          <p class="feature-description">{{ text.cphBody }}</p>
          <div class="project-tags">
            <span>TypeScript</span><span>VS Code</span><span>Competitive programming</span>
          </div>
          <a
            class="text-link project-repo"
            :href="siteLinks.cphNg"
            target="_blank"
            rel="noopener noreferrer"
            >{{ text.repository }}<ArrowIcon /></a
          >
        </div>
        <div class="featured-artwork"><ProjectIllustration :locale="locale" /></div>
      </div>
    </div>
  </section>
</template>
