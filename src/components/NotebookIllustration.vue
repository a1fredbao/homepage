<template>
  <svg
    class="notebook-illustration"
    viewBox="0 0 360 240"
    fill="none"
    aria-hidden="true"
    focusable="false"
  >
    <path
      class="notebook-shadow"
      d="M28 205C78 194 133 198 180 214C228 198 282 194 332 205V218C277 207 231 214 180 232C129 214 83 207 28 218Z"
    />
    <path
      class="notebook-cover"
      d="M24 55C74 39 130 41 180 63C230 41 286 39 336 55V207C283 192 230 197 180 219C130 197 77 192 24 207Z"
    />
    <path
      class="notebook-page-edge"
      d="M35 47C83 35 134 41 180 62C226 41 277 35 325 47V194C277 183 226 189 180 210C134 189 83 183 35 194Z"
    />
    <path
      class="notebook-page"
      d="M35 34C86 24 138 35 180 57C222 35 274 24 325 34V182C273 172 221 182 180 204C139 182 87 172 35 182Z"
    />
    <path class="notebook-fold" d="M180 58V204" />
    <path
      class="notebook-rules"
      d="M56 66C92 63 127 69 157 82M56 91C92 88 127 94 157 107M56 116C92 113 127 119 157 132M56 141C92 138 127 144 157 157M203 83C234 70 270 64 304 67M203 108C234 95 270 89 304 92M203 133C234 120 270 114 304 117M203 158C234 145 270 139 304 142"
    />
    <g class="notebook-bookmark">
      <path d="M250 20H280V122L265 110L250 122Z" class="notebook-ribbon" />
      <path d="M256 20H280V122L265 110L256 117Z" class="notebook-ribbon-light" />
    </g>
    <g class="notebook-details">
      <path d="M13 108H25M19 102V114M328 21H340M334 15V27" />
      <path d="M18 175V183M14 179H22" />
    </g>
  </svg>
</template>

<style scoped>
.notebook-illustration {
  display: block;
  width: min(100%, 320px);
  height: auto;
  flex: none;
}
.notebook-shadow {
  fill: var(--ink);
  opacity: 0.1;
}
.notebook-cover {
  fill: var(--accent);
}
.notebook-page-edge {
  fill: var(--surface);
  stroke: var(--accent);
  stroke-width: 1.5;
}
.notebook-page {
  fill: var(--bg);
  stroke: var(--accent);
  stroke-width: 1.5;
}
.notebook-fold {
  stroke: var(--accent);
  stroke-width: 1.5;
}
.notebook-rules {
  stroke: var(--line);
  stroke-width: 1;
}
.notebook-ribbon {
  fill: var(--secondary-text);
}
.notebook-ribbon-light {
  fill: var(--secondary);
}
.notebook-details {
  stroke: var(--secondary-text);
  stroke-width: 2;
}
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .notebook-bookmark {
    transition: transform 450ms var(--ease);
  }
  .notebook-illustration:hover .notebook-bookmark {
    transform: translateY(-4px);
  }
}
@media (max-width: 760px) {
  .notebook-illustration {
    width: min(100%, 180px);
  }
}
</style>
