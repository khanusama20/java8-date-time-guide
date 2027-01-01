<script setup>
import { RouterLink } from 'vue-router'
import { useSearch } from '@/composables/useSearch'

const { openSearch } = useSearch()
</script>

<template>
  <main class="not-found">
    <div class="nf-code">404</div>
    <h1>Page not found</h1>
    <p>That documentation route doesn't exist. Try searching or jump back to the core Java 8 modules.</p>
    <div class="nf-actions">
      <RouterLink to="/" class="btn-primary">Back Home</RouterLink>
      <button type="button" class="btn-secondary" @click="openSearch">Search Docs</button>
    </div>
  </main>
</template>

<style scoped>
.not-found {
  width: 100%;
  max-width: 560px;
  min-width: 0;
  margin: 5rem auto;
  padding: 0 1.25rem;
  text-align: center;
}

.nf-code {
  font-family: var(--font-mono);
  font-size: 3.5rem;
  font-weight: 800;
  color: var(--accent);
  line-height: 1;
}

h1 {
  margin: 0.75rem 0 0.5rem;
  font-size: 1.8rem;
}

p {
  color: var(--text-secondary);
  margin-bottom: 1.6rem;
}

.nf-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
}

@media (max-width: 640px) {
  .not-found {
    margin: 3rem auto;
  }
  .nf-code {
    font-size: 2.75rem;
  }
}

.btn-primary,
.btn-secondary {
  padding: 0.6rem 1.15rem;
  border-radius: var(--radius-sm);
  font-weight: 600;
  font-size: 0.9rem;
}

.btn-primary {
  background: var(--accent);
  color: #fff;
}

.btn-secondary {
  border: 1px solid var(--border-strong);
  background: var(--bg-surface);
}
</style>
