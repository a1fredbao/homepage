import { readonly, ref, watch } from 'vue'
import type { Locale } from '../content/site'

export type Theme = 'light' | 'dark'

function stored(key: string): string | null {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

function save(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value)
  } catch {
    /* Preferences are optional. */
  }
}

export function usePreferences() {
  const savedLocale = stored('locale')
  const locale = ref<Locale>(
    savedLocale === 'zh' || savedLocale === 'en'
      ? savedLocale
      : navigator.language.toLowerCase().startsWith('zh')
        ? 'zh'
        : 'en',
  )
  const theme = ref<Theme>(stored('theme') === 'dark' ? 'dark' : 'light')

  watch(
    locale,
    (value) => {
      document.documentElement.lang = value === 'zh' ? 'zh-CN' : 'en'
      save('locale', value)
    },
    { immediate: true },
  )
  watch(
    theme,
    (value) => {
      document.documentElement.dataset.theme = value
      document
        .querySelector('meta[name="theme-color"]')
        ?.setAttribute('content', value === 'light' ? '#eef0f3' : '#101114')
      save('theme', value)
    },
    { immediate: true },
  )

  function setLocale(value: Locale) {
    locale.value = value
  }

  function toggleTheme() {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
  }

  return { locale: readonly(locale), theme: readonly(theme), setLocale, toggleTheme }
}
