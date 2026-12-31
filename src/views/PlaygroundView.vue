<script setup>
import { computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { ArrowLeft } from 'lucide-vue-next'
import LeftSidebar from '@/components/layout/LeftSidebar.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import DateFormatterTool from '@/components/playgrounds/DateFormatterTool.vue'
import DateDifferenceTool from '@/components/playgrounds/DateDifferenceTool.vue'
import AgeCalculatorTool from '@/components/playgrounds/AgeCalculatorTool.vue'
import TimeCalculatorTool from '@/components/playgrounds/TimeCalculatorTool.vue'
import TimezoneConverterTool from '@/components/playgrounds/TimezoneConverterTool.vue'
import DurationCalculatorTool from '@/components/playgrounds/DurationCalculatorTool.vue'
import DateManipulationTool from '@/components/playgrounds/DateManipulationTool.vue'

const route = useRoute()

const tools = {
  'date-formatter': DateFormatterTool,
  'date-difference': DateDifferenceTool,
  'age-calculator': AgeCalculatorTool,
  'time-calculator': TimeCalculatorTool,
  'timezone-converter': TimezoneConverterTool,
  'duration-calculator': DurationCalculatorTool,
  'date-manipulation': DateManipulationTool
}

const activeComponent = computed(() => tools[route.params.tool] || null)
</script>

<template>
  <div class="docs-shell">
    <LeftSidebar />
    <div class="pg-main">
      <main class="pg-content">
        <RouterLink to="/playgrounds" class="back-link">
          <ArrowLeft :size="14" /> All Playgrounds
        </RouterLink>

        <component :is="activeComponent" v-if="activeComponent" />

        <div v-else class="pg-missing">
          <h1>Playground not found</h1>
          <p>Choose one of the 7 interactive tools from the Playgrounds hub.</p>
          <RouterLink to="/playgrounds">Go to Playgrounds →</RouterLink>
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
  max-width: 1020px;
  width: 100%;
  margin: 0 auto;
  padding: 1.6rem 2rem 3.5rem;
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  margin-bottom: 1rem;
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--text-muted);
}

.back-link:hover {
  color: var(--accent);
}

.pg-missing {
  padding: 2rem 0;
}

@media (max-width: 640px) {
  .pg-content {
    padding: 1.25rem 1rem 2.5rem;
  }
}
</style>
