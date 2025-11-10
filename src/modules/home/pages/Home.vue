<template>
  <div class="home-page">
    <!-- Hero Section -->
    <section class="hero-section">
      <div class="hero-content">
        <h1 class="hero-title">{{ t('home.home.title') }}</h1>
        <p class="hero-subtitle">{{ t('home.home.subtitle') }}</p>

        <div class="tech-badges">
          <Tag severity="success" value="Vue 3" />
          <Tag severity="info" value="TypeScript" />
          <Tag severity="warn" value="Vite" />
          <Tag value="PrimeVue" />
          <Tag severity="secondary" value="Vue I18n" />
        </div>
      </div>
    </section>

    <Divider />

    <!-- Configuration Overview -->
    <section class="config-section">
      <div class="section-content">
        <h2>{{ t('home.home.configuration') }}</h2>

        <Accordion :multiple="true" :active-index="[0]">
          <!-- Internationalization -->
          <AccordionPanel value="0">
            <AccordionHeader>
              <i class="pi pi-globe mr-2"></i>
              {{ t('home.home.i18n.title') }}
            </AccordionHeader>
            <AccordionContent>
              <div class="config-detail">
                <p>{{ t('home.home.i18n.description') }}</p>
                <ul>
                  <li>
                    <strong>Supported Locales:</strong> English (en), French (fr), Arabic (ar)
                  </li>
                  <li><strong>Default Locale:</strong> French (fr)</li>
                  <li><strong>Auto-detection:</strong> Browser language detection enabled</li>
                  <li><strong>Persistence:</strong> Locale saved in localStorage</li>
                  <li>
                    <strong>Route Localization:</strong> All routes prefixed with locale (e.g.,
                    /fr/home)
                  </li>
                </ul>

                <div class="code-example">
                  <h4>Usage Example:</h4>
                  <pre><code>import { useI18n } from 'vue-i18n'
const { t, locale } = useI18n()

// Translate
const message = t('common.welcome')

// Change locale
locale.value = 'fr'</code></pre>
                </div>

                <div class="demo-section">
                  <h4>Try it:</h4>
                  <p>
                    Current locale: <strong>{{ locale }}</strong>
                  </p>
                  <p>
                    Translated text: <strong>{{ t('home.common.welcome') }}</strong>
                  </p>
                </div>
              </div>
            </AccordionContent>
          </AccordionPanel>

          <!-- Routing -->
          <AccordionPanel value="1">
            <AccordionHeader>
              <i class="pi pi-directions mr-2"></i>
              {{ t('home.home.routing.title') }}
            </AccordionHeader>
            <AccordionContent>
              <div class="config-detail">
                <p>{{ t('home.routing.description') }}</p>
                <ul>
                  <li><strong>Vue Router 4:</strong> Latest routing solution</li>
                  <li><strong>Localized Routes:</strong> Automatic locale prefix generation</li>
                  <li><strong>Lazy Loading:</strong> Components loaded on-demand</li>
                  <li><strong>Navigation Guards:</strong> Locale sync on route change</li>
                  <li>
                    <strong>Custom Composable:</strong> useLocalizedRouter for easy navigation
                  </li>
                </ul>

                <div class="code-example">
                  <h4>Navigation Example:</h4>
                  <pre><code>import { useLocalizedRouter } from '@/composables/useLocalizedRouter'
const { pushLocalized, changeLocale } = useLocalizedRouter()

// Navigate with current locale
pushLocalized({ name: 'home' })

# Change locale and stay on same page
changeLocale('fr')</code></pre>
                </div>
              </div>
            </AccordionContent>
          </AccordionPanel>

          <!-- State Management -->
          <AccordionPanel value="2">
            <AccordionHeader>
              <i class="pi pi-database mr-2"></i>
              {{ t('home.home.state.title') }}
            </AccordionHeader>
            <AccordionContent>
              <div class="config-detail">
                <p>{{ t('home.home.state.description') }}</p>
                <ul>
                  <li><strong>Pinia:</strong> Vue 3 official state management</li>
                  <li><strong>TypeScript Support:</strong> Fully typed stores</li>
                  <li><strong>Modular Stores:</strong> Organized by feature</li>
                  <li><strong>Composition API:</strong> Setup syntax for stores</li>
                </ul>

                <div class="code-example">
                  <h4>Store Example:</h4>
                  <pre><code>import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', () => {
  const user = ref(null)
  
  const login = async (credentials) => {
    // Login logic
  }
  
  return { user, login }
})</code></pre>
                </div>
              </div>
            </AccordionContent>
          </AccordionPanel>

          <!-- UI Framework -->
          <AccordionPanel value="3">
            <AccordionHeader>
              <i class="pi pi-palette mr-2"></i>
              {{ t('home.home.ui.title') }}
            </AccordionHeader>
            <AccordionContent>
              <div class="config-detail">
                <p>{{ t('home.home.ui.description') }}</p>
                <ul>
                  <li><strong>PrimeVue:</strong> Rich component library</li>
                  <li><strong>Theme:</strong> Aura preset with customization</li>
                  <li><strong>Icons:</strong> PrimeIcons included</li>
                  <li><strong>Responsive:</strong> Mobile-first design</li>
                  <li><strong>Accessible:</strong> ARIA compliant components</li>
                </ul>

                <div class="demo-section">
                  <h4>Sample Components:</h4>
                  <div class="component-showcase">
                    <Button label="Primary Button" />
                    <Button label="Secondary" severity="secondary" />
                    <Button label="Success" severity="success" />
                    <InputText placeholder="Input Field" />
                  </div>
                </div>
              </div>
            </AccordionContent>
          </AccordionPanel>

          <!-- HTTP Client -->
          <AccordionPanel value="4">
            <AccordionHeader>
              <i class="pi pi-cloud mr-2"></i>
              {{ t('home.home.http.title') }}
            </AccordionHeader>
            <AccordionContent>
              <div class="config-detail">
                <p>{{ t('home.home.http.description') }}</p>
                <ul>
                  <li><strong>Axios:</strong> Promise-based HTTP client</li>
                  <li><strong>Interceptors:</strong> Request/response handling</li>
                  <li><strong>Base URL:</strong> Configured from environment</li>
                  <li><strong>Error Handling:</strong> Centralized error management</li>
                  <li><strong>Authentication:</strong> Token injection support</li>
                </ul>

                <div class="code-example">
                  <h4>API Call Example:</h4>
                  <pre><code>import axios from 'axios'

// GET request
const data = await axios.get('/api/properties')

// POST request
const result = await axios.post('/api/auth/login', {
  email: 'user@example.com',
  password: 'password'
})</code></pre>
                </div>
              </div>
            </AccordionContent>
          </AccordionPanel>

          <!-- Project Structure -->
          <AccordionPanel value="5">
            <AccordionHeader>
              <i class="pi pi-folder mr-2"></i>
              {{ t('home.home.structure.title') }}
            </AccordionHeader>
            <AccordionContent>
              <div class="config-detail">
                <p>{{ t('home.home.structure.description') }}</p>

                <div class="code-example">
                  <h4>Directory Structure:</h4>
                  <pre><code>src/
├── components/          # Reusable components
│   ├── common/         # Shared components
│   └── feedback/       # Feedback components
├── composables/        # Vue composables
├── layouts/            # Layout components
├── locales/            # Translation files
│   ├── en.json
│   ├── fr.json
│   └── ar.json
├── modules/            # Feature modules
│   └── home/
│       └── pages/
├── plugins/            # Vue plugins
│   ├── axios.ts
│   ├── i18n.ts
│   └── pinia.ts
├── router/             # Routing configuration
│   ├── routes/
│   └── utils/
├── stores/             # Pinia stores
└── main.ts             # App entry point</code></pre>
                </div>
              </div>
            </AccordionContent>
          </AccordionPanel>
        </Accordion>
      </div>
    </section>

    <Divider />

    <!-- Quick Start -->
    <section class="quickstart-section">
      <div class="section-content">
        <h2>{{ t('home.home.quickstart') }}</h2>

        <div class="cards-grid">
          <Card>
            <template #title> <i class="pi pi-download"></i> Installation </template>
            <template #content>
              <pre><code>npm install
npm run dev</code></pre>
            </template>
          </Card>

          <Card>
            <template #title> <i class="pi pi-book"></i> Documentation </template>
            <template #content>
              <ul class="link-list">
                <li><a href="https://vuejs.org" target="_blank">Vue 3 Docs</a></li>
                <li><a href="https://primevue.org" target="_blank">PrimeVue Docs</a></li>
                <li><a href="https://vue-i18n.intlify.dev" target="_blank">Vue I18n Docs</a></li>
                <li><a href="https://pinia.vuejs.org" target="_blank">Pinia Docs</a></li>
              </ul>
            </template>
          </Card>

          <Card>
            <template #title> <i class="pi pi-github"></i> Repository </template>
            <template #content>
              <p>Clone this starter template and start building your application.</p>
              <Button label="View on GitHub" icon="pi pi-github" outlined />
            </template>
          </Card>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t, locale } = useI18n()
</script>

<style scoped>
.home-page {
  min-height: 100vh;
  background: #f8f9fa;
}

.hero-section {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 4rem 2rem;
  text-align: center;
}

.hero-content {
  max-width: 800px;
  margin: 0 auto;
}

.hero-title {
  font-size: 3rem;
  margin: 0 0 1rem;
  font-weight: 700;
}

.hero-subtitle {
  font-size: 1.25rem;
  margin: 0 0 2rem;
  opacity: 0.9;
}

.tech-badges {
  display: flex;
  gap: 0.75rem;
  justify-content: center;
  flex-wrap: wrap;
}

.config-section,
.quickstart-section {
  max-width: 1200px;
  margin: 0 auto;
  padding: 3rem 2rem;
}

.section-content h2 {
  font-size: 2rem;
  margin-bottom: 2rem;
  text-align: center;
}

.config-detail {
  padding: 1rem 0;
}

.config-detail p {
  margin-bottom: 1rem;
  line-height: 1.6;
}

.config-detail ul {
  margin: 1rem 0;
  padding-left: 1.5rem;
}

.config-detail li {
  margin: 0.5rem 0;
  line-height: 1.6;
}

.code-example {
  margin: 1.5rem 0;
  background: #1e1e1e;
  border-radius: 8px;
  overflow: hidden;
}

.code-example h4 {
  background: #2d2d2d;
  color: #fff;
  padding: 0.75rem 1rem;
  margin: 0;
  font-size: 0.9rem;
}

.code-example pre {
  margin: 0;
  padding: 1rem;
  overflow-x: auto;
}

.code-example code {
  color: #d4d4d4;
  font-family: 'Courier New', monospace;
  font-size: 0.875rem;
  line-height: 1.6;
}

.demo-section {
  margin: 1.5rem 0;
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 8px;
  border-left: 4px solid #667eea;
}

.demo-section h4 {
  margin-top: 0;
  color: #667eea;
}

.component-showcase {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  margin-top: 1rem;
}

.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
}

.link-list {
  list-style: none;
  padding: 0;
}

.link-list li {
  margin: 0.5rem 0;
}

.link-list a {
  color: #667eea;
  text-decoration: none;
  transition: color 0.3s;
}

.link-list a:hover {
  color: #764ba2;
  text-decoration: underline;
}

.mr-2 {
  margin-right: 0.5rem;
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 2rem;
  }

  .cards-grid {
    grid-template-columns: 1fr;
  }
}
</style>
