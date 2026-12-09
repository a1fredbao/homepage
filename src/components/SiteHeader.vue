<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import type { Theme } from '../composables/usePreferences'
import type { Locale } from '../content/site'
import { messages } from '../i18n/copy'
import BrandMark from './BrandMark.vue'

const props = defineProps<{ locale: Locale; theme: Theme }>()
const emit = defineEmits<{ localeChange: [locale: Locale]; themeToggle: [] }>()
const text = computed(() => messages[props.locale])
const opened = ref(false)
const headerContent = ref<HTMLElement | null>(null)
const menuButton = ref<HTMLButtonElement | null>(null)
const navigation = ref<HTMLElement | null>(null)
const backgroundInert = new Map<HTMLElement, boolean>()
let backgroundObserver: MutationObserver | undefined
let opener: HTMLElement | null = null
let focusRequest = 0
const navItems = computed(() => [
  { href: '#work', label: text.value.work },
  { href: '#about', label: text.value.about },
  { href: '#journal', label: text.value.journal },
  { href: '#contact', label: text.value.contact },
])

function closeMenu(returnFocus = false) {
  const wasOpen = opened.value
  opened.value = false
  restoreBackground()
  document.body.classList.remove('menu-is-open')
  if (wasOpen && returnFocus) {
    void nextTick().then(() => {
      if (opened.value) return
      const target = opener?.isConnected ? opener : menuButton.value
      if (target?.getClientRects().length) target.focus({ preventScroll: true })
    })
  }
}

function restoreBackground() {
  backgroundObserver?.disconnect()
  backgroundObserver = undefined
  for (const [element, previous] of backgroundInert) element.inert = previous
  backgroundInert.clear()
}

function disableBackground() {
  for (const element of document.querySelectorAll<HTMLElement>('main, footer')) {
    if (!backgroundInert.has(element)) backgroundInert.set(element, element.inert)
    element.inert = true
  }
}

function focusableControls() {
  return [
    ...(headerContent.value?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ) ?? []),
  ].filter(
    (element) =>
      element.getClientRects().length > 0 &&
      getComputedStyle(element).visibility !== 'hidden' &&
      !element.closest('[inert]'),
  )
}

function closeAfterNavigation(event: MouseEvent) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.altKey ||
    event.shiftKey
  )
    return
  const anchor = event.currentTarget as HTMLAnchorElement
  closeMenu()
  // Selecting the current hash does not emit hashchange, so hand off focus here.
  if (anchor.hash !== window.location.hash) return
  void nextTick().then(() => {
    const section = document.getElementById(anchor.hash.slice(1))
    const target = section?.querySelector<HTMLElement>('h1, h2') ?? section
    if (!target) return
    const temporaryTabIndex = !target.hasAttribute('tabindex')
    if (temporaryTabIndex) {
      target.setAttribute('tabindex', '-1')
      target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true })
    }
    target.focus({ preventScroll: true })
  })
}
function onKeydown(event: KeyboardEvent) {
  if (!opened.value) return
  if (event.key === 'Escape') {
    event.preventDefault()
    closeMenu(true)
    return
  }
  if (event.key !== 'Tab' || event.altKey || event.ctrlKey || event.metaKey) return
  const controls = focusableControls()
  const first = controls[0]
  const last = controls[controls.length - 1]
  if (!first || !last) return
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  } else if (!headerContent.value?.contains(document.activeElement)) {
    event.preventDefault()
    first.focus()
  }
}

function onFocusIn(event: FocusEvent) {
  if (
    opened.value &&
    event.target instanceof Node &&
    !headerContent.value?.contains(event.target)
  ) {
    navigation.value?.querySelector('a')?.focus()
  }
}

watch(
  opened,
  async (value) => {
    const request = ++focusRequest
    document.body.classList.toggle('menu-is-open', value)
    if (!value) {
      restoreBackground()
      return
    }
    opener =
      document.activeElement instanceof HTMLElement ? document.activeElement : menuButton.value
    disableBackground()
    // A route can finish mounting while the menu is open. Cover the new page too.
    backgroundObserver = new MutationObserver(disableBackground)
    backgroundObserver.observe(document.getElementById('app') ?? document.body, { childList: true })
    await nextTick()
    if (opened.value && request === focusRequest) {
      navigation.value?.querySelector('a')?.focus()
    }
  },
  { flush: 'post' },
)

function onResize() {
  if (window.innerWidth <= 760 || !opened.value) return
  const menuHadFocus = document.activeElement === menuButton.value
  closeMenu()
  if (menuHadFocus) void nextTick().then(() => navigation.value?.querySelector('a')?.focus())
}
function onHashChange() {
  closeMenu()
}
window.addEventListener('keydown', onKeydown)
window.addEventListener('resize', onResize)
window.addEventListener('focusin', onFocusIn)
window.addEventListener('hashchange', onHashChange)
onBeforeUnmount(() => {
  focusRequest += 1
  restoreBackground()
  document.body.classList.remove('menu-is-open')
  window.removeEventListener('keydown', onKeydown)
  window.removeEventListener('resize', onResize)
  window.removeEventListener('focusin', onFocusIn)
  window.removeEventListener('hashchange', onHashChange)
})
</script>

<template>
  <header class="site-header">
    <div
      ref="headerContent"
      class="wrap header-inner"
      :role="opened ? 'dialog' : undefined"
      :aria-modal="opened ? true : undefined"
      :aria-label="opened ? text.menu : undefined"
    >
      <a class="skip-link" href="#top" @click="closeAfterNavigation">{{ text.skip }}</a>
      <a class="wordmark" href="#top" :aria-label="text.homeLabel" @click="closeAfterNavigation"
        ><BrandMark /></a
      >
      <nav
        id="main-navigation"
        ref="navigation"
        class="main-navigation"
        :class="{ 'is-open': opened }"
        :aria-label="text.mainNavigation"
      >
        <a
          v-for="item in navItems"
          :key="item.href"
          :href="item.href"
          @click="closeAfterNavigation"
          >{{
            item.label
          }}</a
        >
      </nav>
      <div class="header-actions">
        <fieldset class="locale-control" :aria-label="text.language">
          <button
            type="button"
            lang="en"
            aria-label="English"
            :aria-pressed="locale === 'en'"
            @click="emit('localeChange', 'en')"
          >
            EN
          </button>
          <span aria-hidden="true">/</span>
          <button
            type="button"
            lang="zh-CN"
            aria-label="中文"
            :aria-pressed="locale === 'zh'"
            @click="emit('localeChange', 'zh')"
          >
            中
          </button>
        </fieldset>
        <button
          class="theme-control"
          type="button"
          :aria-label="theme === 'light' ? text.switchDark : text.switchLight"
          @click="emit('themeToggle')"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.5" />
            <path d="M12 4a8 8 0 0 0 0 16Z" fill="currentColor" />
          </svg>
        </button>
        <button
          ref="menuButton"
          class="menu-control"
          type="button"
          aria-controls="main-navigation"
          :aria-expanded="opened"
          :aria-label="opened ? text.closeMenu : text.menu"
          @click="opened = !opened"
        >
          <svg v-if="!opened" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 8h18M3 16h18" stroke="currentColor" stroke-width="1.5" />
          </svg>
          <svg v-else viewBox="0 0 24 24" aria-hidden="true">
            <path d="m5 5 14 14M19 5 5 19" stroke="currentColor" stroke-width="1.5" />
          </svg>
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.locale-control {
  border: 0;
  margin: 0;
  padding: 0;
  min-inline-size: 0;
}

@media (max-width: 760px) {
  .main-navigation.is-open {
    overflow-y: auto;
    overscroll-behavior: contain;
  }
}
</style>
