import { createI18n } from 'vue-i18n'
import en from '@/locales/en'
import fr from '@/locales/fr'
import type { App } from 'vue'

export const SUPPORTED_LOCALES = ['en', 'fr']
export const DEFAULT_LOCALE = 'fr'
export const LOCALE_STORAGE_KEY = 'locale'
export type Locale = (typeof SUPPORTED_LOCALES)[number]

/**
 * Get saved locale from localStorage
 */
export function getSavedLocale(): Locale {
  try {
    const saved = localStorage.getItem(LOCALE_STORAGE_KEY)
    if (saved && SUPPORTED_LOCALES.includes(saved as Locale)) {
      return saved as Locale
    }
  } catch (error) {
    console.warn('Failed to get saved locale:', error)
  }
  return DEFAULT_LOCALE
}

/**
 * Save locale to localStorage
 */
export function saveLocale(locale: Locale): void {
  try {
    localStorage.setItem(LOCALE_STORAGE_KEY, locale)
  } catch (error) {
    console.warn('Failed to save locale:', error)
  }
}

/**
 * Detect locale from browser or saved preference
 */
export function detectLocale(): Locale {
  // 1. Check localStorage first
  const savedLocale = getSavedLocale()
  if (savedLocale !== DEFAULT_LOCALE) {
    return savedLocale
  }

  // 2. Check browser language as fallback
  const browserLang = navigator.language.split('-')[0]
  if (SUPPORTED_LOCALES.includes(browserLang as Locale)) {
    return browserLang as Locale
  }

  return DEFAULT_LOCALE
}

const i18n = createI18n({
  legacy: false,
  locale: detectLocale(),
  fallbackLocale: DEFAULT_LOCALE,
  messages: {
    fr,
    en,
  },
})

export const setupI18n = (app: App) => {
  app.use(i18n)
  return i18n
}

export { i18n }
