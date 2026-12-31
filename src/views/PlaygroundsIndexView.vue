<script setup>
import { RouterLink } from 'vue-router'
import { Sparkles, ArrowRight } from 'lucide-vue-next'
import LeftSidebar from '@/components/layout/LeftSidebar.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import JsSimulationNotice from '@/components/playgrounds/JsSimulationNotice.vue'
import { playgroundCards } from '@/config/navigation'
</script>

<template>
  <div class="docs-shell">
    <LeftSidebar />
    <div class="pg-main">
      <main class="pg-content">
        <div class="pg-header">
          <span class="pg-kicker">Interactive Tools</span>
          <h1>Java 8 Date &amp; Time Playgrounds</h1>
          <p>
            Experiment with date formatting, differences, ages, time calculations, time zones, durations, and immutable method chaining — with live Java 8 reference code generated as you tweak inputs.
          </p>
        </div>

        <JsSimulationNotice />

        <div class="tool-grid">
          <RouterLink v-for="tool in playgroundCards" :key="tool.id" :to="tool.to" class="tool-card">
            <div class="tool-top">
              <span class="tool-icon"><Sparkles :size="16" /></span>
              <span class="tool-badge">{{ tool.badge }}</span>
            </div>
            <h2>{{ tool.title }}</h2>
            <p>{{ tool.description }}</p>
            <span class="tool-cta">Open playground <ArrowRight :size="14" /></span>
          </RouterLink>
        </div>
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

.pg-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.pg-content {
  flex: 1;
  max-width: 980px;
  width: 100%;
  margin: 0 auto;
  padding: 2rem 2rem 3.5rem;
}

.pg-header {
  margin-bottom: 1.5rem;
}

.pg-kicker {
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--accent);
}

.pg-header h1 {
  font-size: clamp(1.75rem, 3vw, 2.2rem);
  margin: 0.35rem 0 0.55rem;
}

.pg-header p {
  font-size: 1rem;
  color: var(--text-secondary);
  max-width: 720px;
}

.tool-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
  gap: 1rem;
  margin-top: 1.5rem;
}

.tool-card {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  padding: 1.25rem;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  transition: border-color 0.15s ease, transform 0.12s ease, box-shadow 0.15s ease;
}

.tool-card:hover {
  border-color: var(--accent);
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.tool-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.tool-icon {
  width: 32px;
  height: 32px;
  border-radius: var(--radius-sm);
  background: var(--accent-soft);
  color: var(--accent);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.tool-badge {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  padding: 0.1rem 0.45rem;
  border-radius: 4px;
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  color: var(--text-muted);
}

.tool-card h2 {
  font-size: 1.05rem;
}

.tool-card p {
  font-size: 0.87rem;
  color: var(--text-secondary);
  flex: 1;
}

.tool-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.83rem;
  font-weight: 600;
  color: var(--accent);
  margin-top: 0.25rem;
}

@media (max-width: 640px) {
  .pg-content {
    padding: 1.35rem 1rem 2.5rem;
  }
}
</style>
