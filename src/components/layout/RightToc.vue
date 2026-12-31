<script setup>
import { RouterLink } from 'vue-router'
import { Play } from 'lucide-vue-next'

defineProps({
  items: {
    type: Array,
    default: () => []
  },
  activeId: {
    type: String,
    default: ''
  },
  relatedPlayground: {
    type: String,
    default: ''
  }
})
</script>

<template>
  <aside class="right-toc" aria-label="On this page">
    <div class="toc-inner">
      <div v-if="items.length" class="toc-section">
        <div class="toc-heading">On this page</div>
        <ul class="toc-list">
          <li
            v-for="item in items"
            :key="item.id"
            :class="['toc-item', `level-${item.level}`, { active: activeId === item.id }]"
          >
            <a :href="`#${item.id}`">{{ item.text }}</a>
          </li>
        </ul>
      </div>

      <RouterLink v-if="relatedPlayground" :to="relatedPlayground" class="toc-playground-card">
        <div class="toc-pg-icon"><Play :size="14" /></div>
        <div>
          <div class="toc-pg-title">Try Interactive Tool</div>
          <div class="toc-pg-sub">Experiment in browser</div>
        </div>
      </RouterLink>
    </div>
  </aside>
</template>

<style scoped>
.right-toc {
  width: var(--toc-width);
  flex-shrink: 0;
  padding: 1.75rem 1.15rem 2rem 0.5rem;
}

.toc-inner {
  position: sticky;
  top: calc(var(--header-height) + 1.5rem);
  max-height: calc(100vh - var(--header-height) - 3rem);
  overflow-y: auto;
}

.toc-heading {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-primary);
  margin-bottom: 0.65rem;
  padding-left: 0.75rem;
}

.toc-list {
  list-style: none;
  margin: 0;
  padding: 0;
  border-left: 1px solid var(--border-subtle);
}

.toc-item a {
  display: block;
  padding: 0.25rem 0 0.25rem 0.75rem;
  font-size: 0.81rem;
  line-height: 1.4;
  color: var(--text-muted);
  border-left: 2px solid transparent;
  margin-left: -1px;
  transition: color 0.14s ease, border-color 0.14s ease;
}

.toc-item.level-3 a {
  padding-left: 1.45rem;
  font-size: 0.78rem;
}

.toc-item a:hover {
  color: var(--text-primary);
}

.toc-item.active a {
  color: var(--accent);
  border-left-color: var(--accent);
  font-weight: 600;
}

.toc-playground-card {
  margin-top: 1.4rem;
  padding: 0.75rem;
  border-radius: var(--radius-md);
  border: 1px solid var(--accent-border);
  background: var(--accent-soft);
  display: flex;
  align-items: center;
  gap: 0.65rem;
  transition: transform 0.12s ease, border-color 0.12s ease;
}

.toc-playground-card:hover {
  transform: translateY(-1px);
  border-color: var(--accent);
}

.toc-pg-icon {
  width: 28px;
  height: 28px;
  border-radius: var(--radius-sm);
  background: var(--accent);
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

[data-theme='dark'] .toc-pg-icon {
  color: #0b1120;
}

.toc-pg-title {
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--text-primary);
}

.toc-pg-sub {
  font-size: 0.72rem;
  color: var(--text-muted);
}

@media (max-width: 1279px) {
  .right-toc {
    display: none;
  }
}
</style>
