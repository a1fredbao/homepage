<script setup lang="ts">
import { computed } from 'vue'
import type { Locale } from '../content/site'

const props = defineProps<{ locale: Locale }>()
const description = computed(() =>
  props.locale === 'zh'
    ? 'CPH-NG 项目插画，一份 C++ 代码连接着输入、输出和通过测试的绿色标记。'
    : 'CPH-NG illustration: a C++ source file connected to input, output, and a green test check.',
)
</script>

<template>
  <div class="project-art">
    <svg
      class="project-art-canvas"
      viewBox="0 0 660 540"
      role="img"
      :aria-label="description"
      fill="none"
    >
      <title>{{ description }}</title>
      <g class="art-grid" stroke="currentColor" stroke-width="1">
        <path
          d="M20 30H640M20 90H640M20 150H640M20 210H640M20 270H640M20 330H640M20 390H640M20 450H640M20 510H640M30 20V520M90 20V520M150 20V520M210 20V520M270 20V520M330 20V520M390 20V520M450 20V520M510 20V520M570 20V520M630 20V520"
        />
      </g>
      <g class="art-guides" stroke="currentColor" stroke-width="1.5">
        <path d="M20 30H55M30 20V55M605 510H640M630 485V520" />
        <path d="M434 90H560V190M94 336V450H210" stroke-dasharray="5 7" />
      </g>

      <g class="art-input">
        <path d="M36 84H208V240H36Z" class="art-hard-shadow" transform="translate(8 8)" />
        <path d="M36 84H208V240H36Z" class="art-green" />
        <path d="M36 124H208" class="art-dark-stroke" stroke-width="1.5" />
        <text x="54" y="110" class="art-small-label art-dark-text">INPUT</text>
        <path
          d="M56 150H88M100 150H118M56 174H72M84 174H110M56 198H100"
          class="art-dark-stroke"
          stroke-width="7"
        />
        <path d="M147 161L165 177L147 193" class="art-dark-stroke" stroke-width="6" />
      </g>

      <g class="art-code">
        <path
          d="M156 138H450L490 178V434H156Z"
          class="art-hard-shadow"
          transform="translate(12 12)"
        />
        <path d="M156 138H450L490 178V434H156Z" class="art-paper" />
        <path d="M156 138H450L490 178V200H156Z" class="art-blue" />
        <path d="M450 138V178H490" stroke="#0b0c0e" stroke-width="1.5" />
        <text x="178" y="177" class="art-file-label">main.cpp</text>
        <path
          d="M207 243H194V286L179 299L194 312V355H207M290 243H303V286L318 299L303 312V355H290"
          class="art-blue-stroke"
          stroke-width="12"
        />
        <path d="M270 253L230 346" class="art-blue-stroke" stroke-width="10" />
        <path
          d="M349 254H452M349 275H418M349 310H436M349 331H401"
          class="art-code-lines"
          stroke-width="7"
        />
        <path d="M179 389H278" class="art-blue-stroke" stroke-width="7" />
        <path d="M294 389H339" class="art-code-lines" stroke-width="7" />
      </g>

      <g class="art-output">
        <path d="M436 244H610V359H436Z" class="art-hard-shadow" transform="translate(8 8)" />
        <path d="M436 244H610V359H436Z" class="art-paper" />
        <path d="M436 244H610V283H436Z" class="art-green" />
        <text x="453" y="270" class="art-small-label art-dark-text">OUTPUT</text>
        <path d="M455 311H480M491 311H530M455 333H507" class="art-code-lines" stroke-width="7" />
        <path d="M554 310L564 320L583 299" class="art-blue-stroke" stroke-width="5" />
      </g>

      <g class="art-check">
        <path d="M440 389H542V491H440Z" class="art-hard-shadow" transform="translate(8 8)" />
        <path d="M440 389H542V491H440Z" class="art-green" />
        <path d="M463 438L483 458L521 417" class="art-dark-stroke" stroke-width="10" />
      </g>
      <g class="art-spark art-green-stroke" stroke-width="3">
        <path d="M550 98V132M533 115H567M573 82V96M566 89H580" />
      </g>
    </svg>
  </div>
</template>

<style scoped>
.project-art {
  --art-blue: #4c60ff;
  --art-green: var(--secondary, #b6f454);
  position: relative;
  width: 100%;
  isolation: isolate;
}
.project-art-canvas {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
}
.art-grid {
  color: #a7b4ff;
  opacity: 0.1;
}
.art-guides {
  color: #a7b4ff;
  opacity: 0.5;
}
.art-paper {
  fill: #eef0f3;
}
.art-blue {
  fill: var(--art-blue);
}
.art-blue-stroke {
  stroke: var(--art-blue);
}
.art-green {
  fill: var(--art-green);
}
.art-green-stroke {
  stroke: var(--art-green);
}
.art-dark-stroke {
  stroke: #0b0c0e;
}
.art-hard-shadow {
  fill: #030405;
  stroke: #677270;
  stroke-width: 1;
}
.art-code-lines {
  stroke: #525967;
}
.art-small-label,
.art-file-label {
  font-family: var(--font-mono);
  font-weight: 500;
  font-size: 24px;
  letter-spacing: 1.5px;
}
.art-file-label {
  fill: white;
  font-size: 26px;
  letter-spacing: 0;
}
.art-dark-text {
  fill: #0b0c0e;
}
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .art-input,
  .art-output,
  .art-check,
  .art-spark {
    transition: transform 500ms var(--ease);
  }
  .project-art:hover .art-input {
    transform: translate(-5px, -5px);
  }
  .project-art:hover .art-output {
    transform: translate(5px, -3px);
  }
  .project-art:hover .art-check {
    transform: translate(0, 5px);
  }
  .project-art:hover .art-spark {
    transform: translate(3px, -3px);
  }
}
@media (max-width: 760px) {
  .project-art {
    max-width: 540px;
    margin-inline: auto;
  }
}
</style>
