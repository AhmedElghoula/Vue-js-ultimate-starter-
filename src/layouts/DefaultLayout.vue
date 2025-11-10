<template>
  <div class="default-layout">
    <LanguageSwitcher></LanguageSwitcher>
    <main class="main-content">{{ t('common.welcome') }}</main>
    <router-view />
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import LanguageSwitcher from '@/components/common/LanguageSwitcher.vue'
const { t } = useI18n()
</script>
