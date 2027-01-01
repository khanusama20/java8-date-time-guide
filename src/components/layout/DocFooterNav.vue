<script setup>
import { RouterLink } from 'vue-router'
import { ArrowLeft, ArrowRight } from 'lucide-vue-next'

defineProps({
  prev: { type: Object, default: null },
  next: { type: Object, default: null }
})
</script>

<template>
  <nav v-if="prev || next" class="doc-footer-nav" aria-label="Page pagination">
    <RouterLink v-if="prev" :to="prev.to" class="pager-card prev">
      <span class="pager-label"><ArrowLeft :size="14" /> Previous</span>
      <span class="pager-title">{{ prev.title }}</span>
      <span class="pager-group">{{ prev.group }}</span>
    </RouterLink>
    <div v-else />

    <RouterLink v-if="next" :to="next.to" class="pager-card next">
      <span class="pager-label">Next <ArrowRight :size="14" /></span>
      <span class="pager-title">{{ next.title }}</span>
      <span class="pager-group">{{ next.group }}</span>
    </RouterLink>
  </nav>
</template>

<style scoped>
.doc-footer-nav {
  margin-top: 3rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--border-subtle);
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.9rem;
}

.pager-card {
  min-width: 0;
  overflow-wrap: break-word;
  display: flex;
  flex-direction: column;
  gap: 0.18rem;
  padding: 0.95rem 1.05rem;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  transition: border-color 0.15s ease, transform 0.12s ease;
}

.pager-card:hover {
  border-color: var(--accent);
  transform: translateY(-1px);
}

.pager-card.next {
  text-align: right;
  align-items: flex-end;
}

.pager-label {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.74rem;
  font-weight: 600;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.pager-title {
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--accent);
}

.pager-group {
  font-size: 0.76rem;
  color: var(--text-faint);
}

@media (max-width: 600px) {
  .doc-footer-nav {
    grid-template-columns: 1fr;
  }
  .pager-card.next {
    text-align: left;
    align-items: flex-start;
  }
}
</style>
