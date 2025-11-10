import { createApp } from 'vue'
import App from './App.vue'
import '../style.css'
import PrimeVue from 'primevue/config'
import Aura from '@primeuix/themes/aura'
import { setupPinia } from './plugins/pinia'
import { setupI18n } from './plugins/i18n'
import { setupAxios } from './plugins/axios'
import { setupRouter } from './router'
const app = createApp(App)
app.use(PrimeVue, {
  theme: {
    preset: Aura,
    options: {
      cssLayer: {
        name: 'primevue',
        order: 'theme, base, primevue',
      },
    },
  },
})
setupPinia(app)
setupI18n(app)
setupAxios(app)
setupRouter(app)
app.mount('#app')
