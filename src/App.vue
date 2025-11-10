<template>
  <router-view />
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
//import { useAuthStore } from "./stores/authStore";

//const authStore = useAuthStore();

onMounted(() => {
  // Check if user is already logged in
  // authStore.checkAuth();
})
</script>

<style>
#app {
  font-family:
    -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
</style>
