import type { App } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import { publicRoutes } from './routes/publicRoutes'
import {
  i18n,
  DEFAULT_LOCALE,
  SUPPORTED_LOCALES,
  type Locale,
  detectLocale,
  saveLocale,
} from '@/plugins/i18n'
import { localizeRoutes } from './utils/localizeRoutes'

const localizedPublicRoutes = localizeRoutes(publicRoutes)
//const localizedAuthRoutes = localizeRoutes(authRoutes)
//const localizedDashboardRoutes = localizeRoutes(dashboardRoutes)
//const localizedAdminRoutes = localizeRoutes(adminRoutes)

const routes: RouteRecordRaw[] = [
  // Redirect root to default locale
  {
    path: '/',
    redirect: () => {
      const locale = detectLocale()
      return `/${locale}`
    },
  },

  // All localized routes
  ...localizedPublicRoutes,
  //...localizedAuthRoutes,
  //...localizedDashboardRoutes,
  //...localizedAdminRoutes,

  // Catch-all for non-localized paths - redirect to localized version
  {
    path: '/:pathMatch(.*)*',
    redirect: (to) => {
      const segments = to.path.split('/').filter(Boolean)
      const firstSegment = segments[0]

      // If first segment is not a valid locale, prepend default locale
      if (!SUPPORTED_LOCALES.includes(firstSegment as Locale)) {
        const locale = detectLocale()
        return `/${locale}${to.path}`
      }

      // If it's a valid locale but route not found, go to localized home
      return `/${firstSegment}`
    },
  },

  // Localized 404 page
  ...SUPPORTED_LOCALES.map((locale) => ({
    path: `/${locale}/:pathMatch(.*)*`,
    name: `${locale}-not-found`,
    component: () => import('@/components/feedback/NotFound.vue'),
    meta: {
      locale,
      title: 'Page Not Found',
    },
  })),
]
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

router.beforeEach((to, _from, next) => {
  const locale = (to.meta.locale as Locale) || DEFAULT_LOCALE

  if (i18n.global.locale.value !== locale) {
    i18n.global.locale.value = locale as string as 'en' | 'fr'

    saveLocale(locale)
  }
  // Update HTML lang attribute
  document.querySelector('html')?.setAttribute('lang', locale)

  const title = to.meta.title as string
  if (title) {
    document.title = `${title} -  App`
  }

  next()
})

export default router

export const setupRouter = (app: App) => {
  app.use(router)
  return router
}
