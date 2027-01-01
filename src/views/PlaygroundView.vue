<script setup>
import { computed, watch } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { ArrowLeft } from 'lucide-vue-next'
import DateFormatterTool from '@/components/playgrounds/DateFormatterTool.vue'
import DateDifferenceTool from '@/components/playgrounds/DateDifferenceTool.vue'
import AgeCalculatorTool from '@/components/playgrounds/AgeCalculatorTool.vue'
import TimeCalculatorTool from '@/components/playgrounds/TimeCalculatorTool.vue'
import TimezoneConverterTool from '@/components/playgrounds/TimezoneConverterTool.vue'
import DurationCalculatorTool from '@/components/playgrounds/DurationCalculatorTool.vue'
import DateManipulationTool from '@/components/playgrounds/DateManipulationTool.vue'

const route = useRoute()

const toolRegistry = {
  'date-formatter': { component: DateFormatterTool, title: 'Date Formatter' },
  'date-difference': { component: DateDifferenceTool, title: 'Date Difference Calculator' },
  'age-calculator': { component: AgeCalculatorTool, title: 'Age Calculator' },
  'time-calculator': { component: TimeCalculatorTool, title: 'Time Calculator' },
  'timezone-converter': { component: TimezoneConverterTool, title: 'Timezone Converter' },
  'duration-calculator': { component: DurationCalculatorTool, title: 'Duration Calculator' },
  'date-manipulation': { component: DateManipulationTool, title: 'Date Manipulation Playground' }
}

const activeTool = computed(() => toolRegistry[route.params.tool] || null)

watch(
  activeTool,
  (tool) => {
    document.title = tool
      ? `${tool.title} — Java 8 DateTime Docs`
      : 'Playground Not Found — Java 8 DateTime Docs'
  },
  { immediate: true }
)
</script>

<template>
  <main class="pg-content">
    <RouterLink to="/playgrounds" class="back-link">
      <ArrowLeft :size="14" /> All Playgrounds
    </RouterLink>

    <component :is="activeTool.component" v-if="activeTool" />

    <div v-else class="pg-missing">
      <h1>Playground not found</h1>
      <p>Choose one of the 7 interactive tools from the Playgrounds hub.</p>
      <RouterLink to="/playgrounds" class="back-home">Go to Playgrounds →</RouterLink>
    </div>
  </main>
</template>

<style scoped>
.pg-content {
  flex: 1;
  max-width: 1020px;
  width: 100%;
  min-width: 0;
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

.back-home {
  display: inline-block;
  margin-top: 0.75rem;
  color: var(--accent);
  font-weight: 600;
}

@media (max-width: 640px) {
  .pg-content {
    padding: 1.15rem 0.85rem 2.5rem;
  }
}
</style>
