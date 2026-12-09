<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import JournalReader from './components/JournalReader.vue'
import SiteFooter from './components/SiteFooter.vue'
import SiteHeader from './components/SiteHeader.vue'
import { usePreferences } from './composables/usePreferences'
import { getPostBySlug } from './content/journal'
import { messages } from './i18n/copy'
import { parseSiteLocation } from './lib/navigation'
import HomePage from './pages/HomePage.vue'

const { locale, theme, setLocale, toggleTheme } = usePreferences()
const hash = ref(window.location.hash)
const location = computed(() => parseSiteLocation(hash.value))
const isJournalRoute = computed(() => location.value.page === 'journal')
const pageKey = computed(() => (isJournalRoute.value ? hash.value : 'home'))
let isPageLeaving = false
const post = computed(() => {
  const route = location.value
  return route.page === 'journal' && route.slug ? getPostBySlug(route.slug) : undefined
})
function updateHash() {
  hash.value = window.location.hash
}

function focusContent(target: HTMLElement) {
  const heading = target.querySelector<HTMLElement>('h1, h2') ?? target
  const temporaryTabIndex = !heading.hasAttribute('tabindex')
  if (temporaryTabIndex) {
    heading.setAttribute('tabindex', '-1')
    heading.addEventListener('blur', () => heading.removeAttribute('tabindex'), { once: true })
  }
  heading.focus({ preventScroll: true })
}

function anchorTarget(value: string): HTMLElement | null {
  const route = parseSiteLocation(value)
  return route.page === 'home' && route.anchor ? document.getElementById(route.anchor) : null
}

/** Run after a route is mounted, so focus never lands in a leaving page. */
function navigateToContent(value: string, previousValue?: string, smooth = true) {
  if (isJournalRoute.value) {
    window.scrollTo({ top: 0, behavior: 'instant' })
    document.querySelector<HTMLElement>('.reader h1')?.focus({ preventScroll: true })
    return
  }
  const target = value ? anchorTarget(value) : null
  if (target) {
    target.scrollIntoView({ block: 'start', behavior: smooth ? 'auto' : 'instant' })
    focusContent(target)
  } else if (previousValue?.startsWith('#journal/') || (previousValue && !value) || !smooth) {
    window.scrollTo({ top: 0, behavior: 'instant' })
    const main = document.getElementById('top')
    if (main) focusContent(main)
  }
}

function beforePageLeave(element: Element) {
  isPageLeaving = true
  if (element instanceof HTMLElement) element.inert = true
}

function enterPage() {
  isPageLeaving = false
  // Cross-page navigation lands directly; in-page anchors scroll natively.
  navigateToContent(hash.value, undefined, false)
}
window.addEventListener('hashchange', updateHash)
onBeforeUnmount(() => window.removeEventListener('hashchange', updateHash))

watch(
  [locale, hash],
  () => {
    const text = messages[locale.value]
    document.title = post.value
      ? [post.value.title[locale.value], 'Alfred Bao'].join(' — ')
      : isJournalRoute.value
        ? [text.notFound, 'Alfred Bao'].join(' — ')
        : ['Alfred Bao', locale.value === 'zh' ? '个人主页' : 'Personal website'].join(' — ')
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', post.value?.summary[locale.value] ?? text.metaDescription)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', document.title)
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute('content', post.value?.summary[locale.value] ?? text.metaDescription)
  },
  { immediate: true },
)

watch(
  hash,
  async (value, previousValue, onCleanup) => {
    let cancelled = false
    onCleanup(() => {
      cancelled = true
    })
    await nextTick()
    if (cancelled || isPageLeaving) return
    navigateToContent(value, previousValue)
  },
  { immediate: true, flush: 'post' },
)
</script>

<template
  ><SiteHeader
    :locale="locale"
    :theme="theme"
    @locale-change="setLocale"
    @theme-toggle="toggleTheme"
  />
  <Transition name="page" mode="out-in" @before-leave="beforePageLeave" @enter="enterPage">
    <JournalReader v-if="isJournalRoute" :key="pageKey" :locale="locale" :post="post" />
    <HomePage v-else :key="pageKey" :locale="locale" />
  </Transition>
  <SiteFooter :locale="locale" /></template
>
