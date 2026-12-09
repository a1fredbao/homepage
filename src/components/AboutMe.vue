<script setup lang="ts">
import { computed } from 'vue'
import { identities, type Locale, siteLinks } from '../content/site'
import { messages } from '../i18n/copy'
import ArrowIcon from './ArrowIcon.vue'
import IdentityIllustration from './IdentityIllustration.vue'
import IdentityStatement from './IdentityStatement.vue'

const props = defineProps<{ locale: Locale }>()
const text = computed(() => messages[props.locale])
</script>

<template>
  <section id="about" class="section about-section" aria-labelledby="about-title">
    <div class="wrap">
      <div class="section-heading">
        <h2 id="about-title">{{ text.aboutTitle }}</h2>
        <p>{{ text.aboutIntro }}</p>
      </div>
      <IdentityStatement :key="locale" :locale="locale" />
      <div class="identity-grid">
        <article v-for="identity in identities" :key="identity.id" class="identity-item">
          <IdentityIllustration :kind="identity.id" />
          <h3>{{ identity.name[locale] }}</h3>
          <p>{{ identity.description[locale] }}</p>
          <span class="identity-detail">{{ identity.detail[locale] }}</span>
        </article>
      </div>
      <div class="contest-links">
        <span>{{ text.contestLinks }}</span
        ><a class="text-link" :href="siteLinks.codeforces" target="_blank" rel="noopener noreferrer"
          >Codeforces<ArrowIcon /></a
        ><a class="text-link" :href="siteLinks.atcoder" target="_blank" rel="noopener noreferrer"
          >AtCoder<ArrowIcon /></a
        >
      </div>
    </div>
  </section>
</template>
