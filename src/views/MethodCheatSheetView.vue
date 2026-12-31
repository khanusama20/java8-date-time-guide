<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { Search } from 'lucide-vue-next'
import LeftSidebar from '@/components/layout/LeftSidebar.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import { allMethodGroups } from '@/data/methods'

const query = ref('')
const selectedClass = ref('ALL')
const selectedCategory = ref('ALL')

const categories = computed(() => {
  const set = new Set()
  allMethodGroups.forEach((g) => g.methods.forEach((m) => set.add(m.category)))
  return ['ALL', ...Array.from(set).sort()]
})

const filteredGroups = computed(() => {
  const q = query.value.trim().toLowerCase()
  return allMethodGroups
    .filter((g) => selectedClass.value === 'ALL' || g.id === selectedClass.value)
    .map((g) => {
      const methods = g.methods.filter((m) => {
        if (selectedCategory.value !== 'ALL' && m.category !== selectedCategory.value) return false
        if (!q) return true
        return (
          m.name.toLowerCase().includes(q) ||
          m.params.toLowerCase().includes(q) ||
          m.returns.toLowerCase().includes(q) ||
          m.note.toLowerCase().includes(q) ||
          g.id.toLowerCase().includes(q)
        )
      })
      return methods.length ? { ...g, methods } : null
    })
    .filter(Boolean)
})

const totalVisible = computed(() => filteredGroups.value.reduce((acc, g) => acc + g.methods.length, 0))
</script>

<template>
  <div class="docs-shell">
    <LeftSidebar />
    <div class="cs-main">
      <main class="cs-content">
        <header class="cs-header">
          <div class="cs-pills">
            <span class="pill accent">Quick Reference</span>
            <span class="pill java8">Java 8 Only</span>
          </div>
          <h1>Java 8 Date &amp; Time Method Cheat Sheet</h1>
          <p>
            Search and filter every important method across the 7 covered modules. Click any method row link to jump straight to detailed explanations and runnable examples.
          </p>
        </header>

        <div class="cs-controls">
          <div class="search-box">
            <Search :size="15" class="search-icon" />
            <input
              v-model="query"
              type="search"
              placeholder="Filter by method, parameter, return type, or keyword..."
              aria-label="Filter methods"
            />
          </div>
          <select v-model="selectedClass" aria-label="Filter by class">
            <option value="ALL">All 7 modules</option>
            <option v-for="g in allMethodGroups" :key="g.id" :value="g.id">{{ g.id }}</option>
          </select>
          <select v-model="selectedCategory" aria-label="Filter by category">
            <option v-for="c in categories" :key="c" :value="c">
              {{ c === 'ALL' ? 'All categories' : c }}
            </option>
          </select>
        </div>

        <p class="cs-count">Showing <strong>{{ totalVisible }}</strong> methods across <strong>{{ filteredGroups.length }}</strong> class group(s).</p>

        <section v-for="group in filteredGroups" :key="group.id" class="cs-group">
          <div class="cs-group-head">
            <h2>{{ group.id }}</h2>
            <code>{{ group.pkg }}.{{ group.id }}</code>
          </div>
          <div class="table-wrap">
            <table class="cs-table">
              <thead>
                <tr>
                  <th>Method</th>
                  <th>Category</th>
                  <th>Parameters</th>
                  <th>Returns</th>
                  <th>Purpose</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="m in group.methods" :key="m.name">
                  <td>
                    <RouterLink :to="m.doc" class="method-link"><code>{{ m.name }}</code></RouterLink>
                  </td>
                  <td><span class="cat-badge">{{ m.category }}</span></td>
                  <td><code>{{ m.params }}</code></td>
                  <td><code>{{ m.returns }}</code></td>
                  <td>{{ m.note }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <p v-if="!filteredGroups.length" class="cs-empty">
          No methods match your current filters. Clear the search or choose "All 7 modules".
        </p>
      </main>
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

.cs-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.cs-content {
  flex: 1;
  width: 100%;
  max-width: 1060px;
  margin: 0 auto;
  padding: 2rem 2rem 3.5rem;
}

.cs-header {
  margin-bottom: 1.5rem;
}

.cs-pills {
  display: flex;
  gap: 0.45rem;
  margin-bottom: 0.7rem;
}

.pill {
  padding: 0.14rem 0.5rem;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 600;
}

.pill.accent {
  background: var(--accent-soft);
  color: var(--accent);
  border: 1px solid var(--accent-border);
}

.pill.java8 {
  background: var(--java-soft);
  color: var(--java-accent);
  border: 1px solid var(--java-border);
}

.cs-header h1 {
  font-size: clamp(1.7rem, 3vw, 2.2rem);
  margin-bottom: 0.5rem;
}

.cs-header p {
  color: var(--text-secondary);
  max-width: 720px;
}

.cs-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
  margin-bottom: 0.85rem;
}

.search-box {
  position: relative;
  flex: 1;
  min-width: 240px;
}

.search-icon {
  position: absolute;
  left: 0.7rem;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-faint);
}

.search-box input,
.cs-controls select {
  padding: 0.5rem 0.75rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  font-size: 0.88rem;
  color: var(--text-primary);
}

.search-box input {
  width: 100%;
  padding-left: 2.1rem;
}

.cs-count {
  font-size: 0.84rem;
  color: var(--text-muted);
  margin-bottom: 1.5rem;
}

.cs-group {
  margin-bottom: 2.25rem;
}

.cs-group-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 0.65rem;
}

.cs-group-head h2 {
  font-size: 1.3rem;
}

.cs-group-head code {
  font-size: 0.78rem;
  color: var(--text-muted);
}

.cs-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.85rem;
  text-align: left;
}

.cs-table thead {
  background: var(--bg-surface);
}

.cs-table th,
.cs-table td {
  padding: 0.6rem 0.8rem;
  border-bottom: 1px solid var(--border-subtle);
  vertical-align: top;
}

.cs-table tbody tr:last-child td {
  border-bottom: none;
}

.cs-table tbody tr:hover {
  background: var(--bg-surface);
}

.cs-table code {
  font-size: 0.8em;
}

.method-link code {
  color: var(--accent);
  font-weight: 600;
}

.method-link:hover code {
  text-decoration: underline;
}

.cat-badge {
  display: inline-block;
  padding: 0.1rem 0.42rem;
  border-radius: 4px;
  font-size: 0.72rem;
  font-weight: 600;
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  color: var(--text-secondary);
  white-space: nowrap;
}

.cs-empty {
  padding: 2rem;
  text-align: center;
  color: var(--text-muted);
  border: 1px dashed var(--border-strong);
  border-radius: var(--radius-md);
}

@media (max-width: 640px) {
  .cs-content {
    padding: 1.35rem 1rem 2.5rem;
  }
}
</style>
