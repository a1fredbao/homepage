<script setup lang="ts">
import { computed } from 'vue'
import type { Locale } from '../content/site'
import { messages } from '../i18n/copy'

const props = defineProps<{ locale: Locale }>()
const text = computed(() => messages[props.locale])
</script>

<template>
  <section id="play" class="section player-section" aria-labelledby="play-title">
    <div class="wrap player-layout">
      <div class="player-copy">
        <p class="section-label">{{ text.favorite }}</p>
        <h2 id="play-title">{{ text.game }}<span>{{ text.gameZh }}</span></h2>
        <p class="player-description">{{ text.gameDescription }}</p>
        <div class="player-signoff">
          <span aria-hidden="true">+</span><span>Alfred, offline.</span>
        </div>
      </div>
      <div class="player-portrait">
        <img
          src="/avatar.webp"
          width="800"
          height="800"
          :alt="text.profileAlt"
          loading="lazy"
          decoding="async"
        >
      </div>
    </div>
  </section>
</template>
