<script setup>
import { RouterView } from 'vue-router'
import AppHeader from '@/components/layout/AppHeader.vue'
import SearchModal from '@/components/search/SearchModal.vue'
</script>

<template>
  <div class="app-root">
    <AppHeader />
    <RouterView />
    <SearchModal />
  </div>
</template>

<style scoped>
.app-root {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
</style>
