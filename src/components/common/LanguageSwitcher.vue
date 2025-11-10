<template>
  <div class="card flex justify-center">
    <Dropdown
      v-model="selectedLocale"
      :options="cities"
      @change="handleLocaleChange"
      optionLabel="name"
      optionValue="value"
      placeholder="Select a language"
      class="w-full md:w-56"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import type { Locale } from '@/plugins/i18n'
import { useLocalizedRouter } from '@/composables/useLocalizedRouter'
import Dropdown from 'primevue/dropdown'

const route = useRoute()
const { changeLocale } = useLocalizedRouter()

const cities = ref([
  { name: 'English', value: 'en' },
  { name: 'Français', value: 'fr' },
])

const selectedLocale = ref<Locale>((route.meta.locale as Locale) || 'en')

const handleLocaleChange = async () => {
  await changeLocale(selectedLocale.value)
}
</script>

<style></style>
