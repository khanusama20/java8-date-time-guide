<script setup>
import { ref, computed } from 'vue'
import PlaygroundShell from './PlaygroundShell.vue'
import { parseLocalDateTimeInput, durationBetween, pad } from '@/utils/dateEngine'
import { genDurationCode } from '@/utils/javaCodeGen'

const startInput = ref('2025-03-15T09:10:15')
const endInput = ref('2025-03-16T12:45:50')

function setEndToNow() {
  const n = new Date()
  endInput.value = `${n.getFullYear()}-${pad(n.getMonth() + 1)}-${pad(n.getDate())}T${pad(n.getHours())}:${pad(n.getMinutes())}:${pad(n.getSeconds())}`
}

const start = computed(() => parseLocalDateTimeInput(startInput.value))
const end = computed(() => parseLocalDateTimeInput(endInput.value))
const dur = computed(() => {
  if (!start.value || !end.value) return null
  return durationBetween(start.value, end.value)
})

const javaCode = computed(() => {
  const s = start.value || { year: 2025, month: 3, day: 15, hour: 9, minute: 10, second: 15 }
  const e = end.value || { year: 2025, month: 3, day: 16, hour: 12, minute: 45, second: 50 }
  return genDurationCode(s, e)
})
</script>

<template>
  <PlaygroundShell
    title="Duration Calculator"
    description="Measure exact elapsed time between two date-time values using Java 8-safe Duration breakdown math."
    badge="Duration"
    :java-code="javaCode"
  >
    <template #controls>
      <div class="field">
        <label for="dur-start">Start Date &amp; Time</label>
        <input id="dur-start" v-model="startInput" type="datetime-local" step="1" />
      </div>

      <div class="field">
        <div class="label-row">
          <label for="dur-end">End Date &amp; Time</label>
          <button type="button" class="preset-chip" @click="setEndToNow">Use Now</button>
        </div>
        <input id="dur-end" v-model="endInput" type="datetime-local" step="1" />
      </div>
    </template>

    <template #result>
      <div v-if="!dur" class="pg-error">Please enter valid start and end date-time values.</div>
      <template v-else>
        <div class="result-hero">
          <div class="result-hero-label">Elapsed Breakdown (Java 8-safe)</div>
          <div class="result-hero-value">
            {{ dur.isNegative ? '−' : '' }}{{ dur.parts.days }}d {{ dur.parts.hours }}h {{ dur.parts.minutes }}m {{ dur.parts.seconds }}s
          </div>
          <div class="iso-sub">ISO-8601: <code>{{ dur.iso }}</code></div>
        </div>

        <div class="stat-grid">
          <div class="stat-card">
            <div class="stat-label">toHours()</div>
            <div class="stat-value">{{ dur.totalHours.toLocaleString() }}</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">toMinutes()</div>
            <div class="stat-value">{{ dur.totalMinutes.toLocaleString() }}</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">getSeconds()</div>
            <div class="stat-value">{{ dur.totalSeconds.toLocaleString() }}</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">toDays()</div>
            <div class="stat-value">{{ dur.totalDays.toLocaleString() }}</div>
          </div>
        </div>

        <div v-if="dur.isNegative" class="pg-warn">
          End is before Start, so <code>Duration.between</code> returns a negative duration (<code>isNegative() == true</code>).
        </div>
      </template>
    </template>
  </PlaygroundShell>
</template>

<style scoped>
.label-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.iso-sub {
  margin-top: 0.25rem;
  font-size: 0.78rem;
  color: var(--text-muted);
}
</style>
