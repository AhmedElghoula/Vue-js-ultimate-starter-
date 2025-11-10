import { createPinia } from 'pinia'
import type { App } from 'vue'

export const setupPinia = (app: App) => {
  const pinia = createPinia()
  app.use(pinia)
  return pinia
}
