import { useRouter, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { buildLocalizedRouteName, getBaseRouteName } from '@/router/utils/localizeRoutes'

import type { RouteLocationRaw } from 'vue-router'
import { saveLocale, type Locale } from '@/plugins/i18n'

export function useLocalizedRouter() {
  const router = useRouter()
  const route = useRoute()
  const { locale } = useI18n()

  /**
   * Navigate to a route with current locale
   */
  const pushLocalized = (to: RouteLocationRaw) => {
    if (typeof to === 'string') {
      // If it's a string path, prepend locale
      return router.push(`/${locale.value}${to}`)
    }

    if (to.name) {
      // If it has a name, localize it
      const baseRouteName = typeof to.name === 'string' ? to.name : String(to.name)

      return router.push({
        ...to,
        name: buildLocalizedRouteName(baseRouteName, locale.value as Locale),
      })
    }

    return router.push(to)
  }

  /**
   * Replace current route with localized version
   */
  const replaceLocalized = (to: RouteLocationRaw) => {
    if (typeof to === 'string') {
      return router.replace(`/${locale.value}${to}`)
    }

    if (to.name) {
      const baseRouteName = typeof to.name === 'string' ? to.name : String(to.name)

      return router.replace({
        ...to,
        name: buildLocalizedRouteName(baseRouteName, locale.value as Locale),
      })
    }

    return router.replace(to)
  }

  /**
   * Get current locale from route
   */
  const currentLocale = () => route.meta.locale as Locale

  /**
   * Change locale and navigate to the same page
   */
  const changeLocale = async (newLocale: Locale) => {
    const baseRouteName = getBaseRouteName(route.name)

    if (!baseRouteName) {
      // If no route name, just navigate to home with new locale
      saveLocale(newLocale)
      await router.push({ name: `${newLocale}-home` })
      return
    }

    // Build new localized route name
    const newRouteName = buildLocalizedRouteName(baseRouteName, newLocale)

    try {
      // Save locale preference before navigation
      saveLocale(newLocale)

      // Navigate to the same route but with new locale
      await router.push({
        name: newRouteName,
        params: route.params,
        query: route.query,
      })
    } catch (error) {
      // If route doesn't exist, fallback to home
      await router.push({ name: `${newLocale}-home` })
    }
  }

  return {
    pushLocalized,
    replaceLocalized,
    currentLocale,
    changeLocale,
  }
}
