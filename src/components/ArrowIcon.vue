<script setup lang="ts">
defineProps<{ direction?: 'up-right' | 'down' | 'left' }>()
</script>

<template>
  <svg class="arrow-icon" :class="direction" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M5 19 19 5M5 5h14v14"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="square"
    />
  </svg>
</template>
