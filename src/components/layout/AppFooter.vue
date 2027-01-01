<script setup>
import { siteConfig } from '@/config/siteConfig'
</script>

<template>
  <footer class="app-footer">
    <div class="footer-inner">
      <p class="footer-main">{{ siteConfig.footerNote }}</p>
      <p class="footer-sub">
        All code snippets target <strong>Java 8</strong> compatibility. Playground calculations run client-side in JavaScript.
      </p>
    </div>
  </footer>
</template>

<style scoped>
.app-footer {
  width: 100%;
  min-width: 0;
  border-top: 1px solid var(--border-subtle);
  padding: 1.5rem 1rem;
  background: var(--bg-surface);
  text-align: center;
  overflow-wrap: break-word;
}

.footer-inner {
  max-width: 780px;
  margin: 0 auto;
}

.footer-main {
  font-size: 0.85rem;
  color: var(--text-secondary);
}

.footer-sub {
  margin-top: 0.35rem;
  font-size: 0.78rem;
  color: var(--text-muted);
}
</style>
