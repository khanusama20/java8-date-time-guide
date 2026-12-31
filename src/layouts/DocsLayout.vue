<script setup>
import { RouterView } from 'vue-router'
import LeftSidebar from '@/components/layout/LeftSidebar.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
</script>

<template>
  <div class="docs-shell">
    <LeftSidebar />
    <div class="docs-main-area">
      <div class="docs-router-slot">
        <RouterView />
      </div>
      <AppFooter />
    </div>
  </div>
</template>

<style scoped>
.docs-shell {
  display: flex;
  max-width: var(--container-max-width);
  margin: 0 auto;
  min-height: calc(100vh - var(--header-height));
}

.docs-main-area {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.docs-router-slot {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}
</style>
