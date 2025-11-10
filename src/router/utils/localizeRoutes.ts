import type { RouteRecordRaw } from 'vue-router'
import { SUPPORTED_LOCALES, DEFAULT_LOCALE, type Locale } from '@/plugins/i18n'
export interface LocalizedRouteMeta {
  locale?: Locale
  title?: string
  requiresAuth?: boolean
  [key: string]: any //eslint-disable-line
}
/**
 * Generate localized routes with locale prefix
 */
export function localizeRoutes(routes: RouteRecordRaw[]): RouteRecordRaw[] {
  const localizedRoutes: RouteRecordRaw[] = []

  SUPPORTED_LOCALES.forEach((locale) => {
    routes.forEach((route) => {
      const localizedRoute = localizeRoute(route, locale)
      localizedRoutes.push(localizedRoute)
    })
  })

  return localizedRoutes
}

/**
 * Localize a single route
 */
function localizeRoute(route: RouteRecordRaw, locale: Locale): RouteRecordRaw {
  const localizedPath = `/${locale}${route.path === '/' ? '' : route.path}`

  const localizedRoute: RouteRecordRaw = {
    ...route,
    path: localizedPath,
    name: route.name ? `${locale}-${String(route.name)}` : undefined,
    meta: {
      ...route.meta,
      locale,
    },
  }

  // Recursively localize children routes
  if (route.children && route.children.length > 0) {
    localizedRoute.children = route.children.map((child) => {
      return {
        ...child,
        name: child.name ? `${locale}-${String(child.name)}` : undefined,
        meta: {
          ...child.meta,
          locale,
        },
      }
    })
  }

  return localizedRoute
}

/**
 * Get locale from route path
 */
export function getLocaleFromPath(path: string): Locale {
  const segments = path.split('/').filter(Boolean)
  const firstSegment = segments[0] as Locale

  if (SUPPORTED_LOCALES.includes(firstSegment)) {
    return firstSegment
  }

  return DEFAULT_LOCALE
}

/**
 * Get route name without locale prefix
 */
export function getBaseRouteName(name: string | symbol | undefined): string {
  if (!name) return ''
  const nameStr = String(name)
  return nameStr.replace(/^(en|fr|ar)-/, '')
}
/**
 * Build localized route name
 */
export function buildLocalizedRouteName(baseName: string, locale: Locale): string {
  return `${locale}-${baseName}`
}
