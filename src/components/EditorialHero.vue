<script setup lang="ts">
import { computed, ref } from 'vue'
import { useHeroEntrance } from '../composables/useEditorialMotion'
import { identities, type Locale } from '../content/site'
import { messages } from '../i18n/copy'
import ArrowIcon from './ArrowIcon.vue'

const props = defineProps<{ locale: Locale }>()
const text = computed(() => messages[props.locale])
const root = ref<HTMLElement | null>(null)
useHeroEntrance(root)
</script>

<template>
  <section ref="root" class="hero hero--editorial" aria-labelledby="hero-title">
    <div class="wrap hero-inner">
      <div class="hero-topline" data-enter-detail>
        <span>{{ text.personal }}</span
        ><span>{{ text.place }} <span class="timezone">/ UTC+8</span></span>
      </div>
      <div class="hero-composition">
        <h1 id="hero-title" aria-label="Alfred Bao">
          <span class="name-line" data-enter-line>Alfred</span
          ><span class="name-line name-second" data-enter-line
            >Bao<span class="name-period">.</span></span
          >
        </h1>
        <div class="hero-side" data-enter-detail>
          <svg class="editorial-asterisk" viewBox="0 0 100 100" fill="none" aria-hidden="true">
            <path
              d="M50 0v100M0 50h100M15 15l70 70M15 85l70-70"
              stroke="currentColor"
              stroke-width="16"
            />
          </svg>
          <p>
            {{ text.current }}<br><a class="text-link" href="#work">CPH-NG <ArrowIcon /></a>
          </p>
        </div>
      </div>
      <div class="hero-bottom" data-enter-detail>
        <p class="hero-intro">{{ text.intro }}</p>
        <a class="btn btn--primary" href="#work"
          >{{ text.seeWork }}<ArrowIcon direction="down" /></a
        >
      </div>
      <div class="hero-index" data-enter-detail>
        <span class="hero-roles">
          <span v-for="(identity, index) in identities" :key="identity.id" class="hero-role">
            {{ identity.name[locale]
            }}<i v-if="index < identities.length - 1" aria-hidden="true">/</i>
          </span>
        </span>
        <a href="#work" :aria-label="text.scroll"><ArrowIcon direction="down" /></a>
      </div>
    </div>
  </section>
</template>
