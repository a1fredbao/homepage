<script setup lang="ts">
import { computed, ref } from 'vue'
import { useStatementMotion } from '../composables/useEditorialMotion'
import type { Locale } from '../content/site'
import { messages } from '../i18n/copy'

const props = defineProps<{ locale: Locale }>()
const root = ref<HTMLElement | null>(null)
const words = computed(() =>
  props.locale === 'zh'
    ? messages.zh.statement
        .split('。')
        .filter(Boolean)
        .map((part) => `${part}。`)
    : messages.en.statement.split(' '),
)
useStatementMotion(root)
</script>

<template>
  <p ref="root" class="identity-statement" :aria-label="messages[locale].statement">
    <span v-for="(word, index) in words" :key="index" data-word aria-hidden="true"
      >{{ word }}{{ locale === 'en' ? ' ' : '' }}</span
    >
  </p>
</template>
