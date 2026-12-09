<script setup lang="ts">
import type { Identity } from '../content/site'

defineProps<{ kind: Identity['id'] }>()
</script>

<template>
  <svg class="identity-illustration" viewBox="0 0 240 112" fill="none" aria-hidden="true">
    <path class="art-guide" d="M0 98h240M24 0v112M216 0v112" />
    <g v-if="kind === 'student'">
      <path class="art-lime" d="M39 34h54l20 13 20-13h54v60h-54l-20 10-20-10H39Z" />
      <path
        class="art-line"
        d="M39 34h54l20 13 20-13h54v60h-54l-20 10-20-10H39V34Zm74 13v57M52 49h33m-33 12h40m-40 12h25m58-24h37m-37 12h26"
      />
      <path class="art-solid" d="m152 8 9 9-26 26-12 3 3-12Z" />
      <path class="art-line" d="m157 13-27 27m70-25v16m-8-8h16" />
    </g>
    <g v-else-if="kind === 'developer'">
      <path class="art-lime" d="M96 16h72v72H96z" />
      <path class="art-line" d="M64 20v59q0 13 13 13h76M64 52h55q13 0 13-13V22" />
      <path class="art-solid" d="m154 44 13-13 13 13-13 13Z" />
      <circle class="art-paper" cx="64" cy="20" r="10" />
      <circle class="art-paper" cx="64" cy="52" r="10" />
      <circle class="art-paper" cx="132" cy="20" r="10" />
      <circle class="art-paper" cx="165" cy="92" r="10" />
      <path class="art-line" d="m194 62 11 11-11 11m-84-20-11 11 11 11" />
    </g>
    <g v-else-if="kind === 'competitor'">
      <circle class="art-lime" cx="123" cy="58" r="46" />
      <path class="art-line" d="m44 84 42-50 51 44 53-53M44 84l93-6M86 34l104-9" />
      <circle class="art-paper" cx="44" cy="84" r="9" />
      <circle class="art-paper" cx="86" cy="34" r="9" />
      <circle class="art-solid" cx="137" cy="78" r="10" />
      <circle class="art-paper" cx="190" cy="25" r="9" />
      <path class="art-line" d="M176 95h29M198 84l11 11-11 11" />
    </g>
    <g v-else>
      <path class="art-lime" d="M55 22h134v70H55z" />
      <path class="art-line" d="M55 22h134v70H55zM88 22v70m34-70v70m34-70v70M55 57h134" />
      <path class="art-solid" d="m105 22 17-17 17 17-17 17Z" />
      <path class="art-paper" d="m151 75 17-17 17 17-17 17ZM41 39h26v26H41z" />
      <path class="art-line" d="M47 52h14m-7-7v14M207 35v16m-8-8h16" />
    </g>
  </svg>
</template>

<style scoped>
.identity-illustration {
  width: 100%;
  max-width: 240px;
  height: 100px;
  margin-bottom: 24px;
  color: var(--accent);
  overflow: visible;
}
.art-guide {
  stroke: var(--line);
  stroke-width: 1;
}
.art-lime {
  fill: var(--secondary);
}
.art-line,
.art-paper {
  stroke: currentColor;
  stroke-width: 2.5;
  stroke-linecap: square;
  stroke-linejoin: miter;
}
.art-solid {
  fill: currentColor;
}
.art-paper {
  fill: var(--surface);
}
@media (max-width: 760px) {
  .identity-illustration {
    height: 80px;
    margin-bottom: 20px;
  }
}
</style>
