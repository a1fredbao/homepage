<template>
  <svg class="brand-mark" viewBox="0 0 80 52" fill="none" aria-hidden="true" focusable="false">
    <path
      fill="currentColor"
      fill-rule="evenodd"
      d="M1 49 28 3h18c11 0 18 5 18 13 0 5-3 9-7 11 6 2 9 5 9 11 0 8-7 13-19 13H28V34H18L9 49H1Zm21-22h6V16l-6 11Zm14-16v12h9c7 0 10-2 10-6s-3-6-10-6h-9Zm0 20v12h10c7 0 11-2 11-6s-4-6-11-6H36Z"
      clip-rule="evenodd"
    />
    <path class="brand-mark-accent" d="M72 43h8v8h-8z" />
  </svg>
</template>

<style scoped>
.brand-mark {
  display: block;
  width: 61px;
  height: 40px;
  overflow: visible;
}

.brand-mark-accent {
  fill: var(--secondary, #b8ed45);
}

@media (max-width: 760px) {
  .brand-mark {
    width: 55px;
    height: 36px;
  }
}
</style>
