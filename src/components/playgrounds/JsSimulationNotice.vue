<script setup>
import { Info } from 'lucide-vue-next'
import { siteConfig } from '@/config/siteConfig'
</script>

<template>
  <div class="js-notice" role="note">
    <Info :size="16" class="notice-icon" />
    <p>
      <strong>Browser-side JavaScript Simulation:</strong>
      {{ siteConfig.jsDisclaimer }}
    </p>
  </div>
</template>

<style scoped>
.js-notice {
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  padding: 0.72rem 0.95rem;
  border-radius: var(--radius-md);
  border: 1px solid rgba(37, 99, 235, 0.25);
  border-left: 4px solid var(--info-border);
  background: var(--info-bg);
  color: var(--info-text);
  font-size: 0.84rem;
  line-height: 1.5;
}

.notice-icon {
  flex-shrink: 0;
  margin-top: 0.15rem;
}

.js-notice p {
  margin: 0;
  min-width: 0;
  overflow-wrap: break-word;
}
</style>
