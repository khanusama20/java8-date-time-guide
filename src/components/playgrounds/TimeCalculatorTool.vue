<script setup>
import { ref, computed } from 'vue'
import PlaygroundShell from './PlaygroundShell.vue'
import { parseLocalTime, addTimeDelta, formatLocalTime } from '@/utils/dateEngine'
import { genTimeCalcCode } from '@/utils/javaCodeGen'

const baseInput = ref('23:30:00')
const operation = ref('+')
const hours = ref(1)
const minutes = ref(45)
const seconds = ref(0)

const baseTime = computed(() => parseLocalTime(baseInput.value))
const result = computed(() => {
  if (!baseTime.value) return null
  const sign = operation.value === '-' ? -1 : 1
  return addTimeDelta(baseTime.value, sign, Number(hours.value) || 0, Number(minutes.value) || 0, Number(seconds.value) || 0)
})

function applyPreset(op, h, m, s) {
  operation.value = op
  hours.value = h
  minutes.value = m
  seconds.value = s
}

const javaCode = computed(() => {
  const b = baseTime.value || { hour: 23, minute: 30, second: 0 }
  return genTimeCalcCode(b, operation.value, Number(hours.value) || 0, Number(minutes.value) || 0, Number(seconds.value) || 0)
})
</script>

<template>
  <PlaygroundShell
    title="Time Calculator"
    description="Add or subtract hours, minutes, and seconds on a LocalTime and observe 24-hour wrap-around."
    badge="LocalTime"
    :java-code="javaCode"
  >
    <template #controls>
      <div class="field">
        <label for="time-base">Base Time (24-hour)</label>
        <input id="time-base" v-model="baseInput" type="time" step="1" />
      </div>

      <div class="field">
        <label>Operation</label>
        <div class="op-toggle">
          <button type="button" :class="{ active: operation === '+' }" @click="operation = '+'">+ Add</button>
          <button type="button" :class="{ active: operation === '-' }" @click="operation = '-'">− Subtract</button>
        </div>
      </div>

      <div class="field-row">
        <div class="field">
          <label for="time-h">Hours</label>
          <input id="time-h" v-model.number="hours" type="number" min="0" />
        </div>
        <div class="field">
          <label for="time-m">Minutes</label>
          <input id="time-m" v-model.number="minutes" type="number" min="0" />
        </div>
        <div class="field">
          <label for="time-s">Seconds</label>
          <input id="time-s" v-model.number="seconds" type="number" min="0" />
        </div>
      </div>

      <div class="chip-row">
        <button type="button" class="preset-chip" @click="applyPreset('+', 0, 45, 0)">+45m</button>
        <button type="button" class="preset-chip" @click="applyPreset('+', 2, 30, 0)">+2h 30m</button>
        <button type="button" class="preset-chip" @click="applyPreset('-', 1, 30, 0)">-1h 30m</button>
        <button type="button" class="preset-chip" @click="applyPreset('+', 25, 0, 0)">+25h</button>
      </div>
    </template>

    <template #result>
      <div v-if="!result" class="pg-error">Please enter a valid 24-hour time.</div>
      <template v-else>
        <div class="result-hero">
          <div class="result-hero-label">Resulting LocalTime</div>
          <div class="result-hero-value">{{ formatLocalTime(result.result, true) }}</div>
        </div>

        <div class="stat-grid">
          <div class="stat-card">
            <div class="stat-label">Day Overflow</div>
            <div class="stat-value">
              {{ result.dayOffset === 0 ? 'Same day' : `${result.dayOffset > 0 ? '+' : ''}${result.dayOffset} day(s)` }}
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-label">toSecondOfDay()</div>
            <div class="stat-value">{{ result.secondOfDay.toLocaleString() }}</div>
          </div>
        </div>

        <div v-if="result.dayOffset !== 0" class="pg-warn">
          Wrapped past midnight by <strong>{{ Math.abs(result.dayOffset) }} day(s)</strong>. Remember: Java 8 <code>LocalTime</code> silently wraps modulo 24h without tracking the day!
        </div>
      </template>
    </template>
  </PlaygroundShell>
</template>

<style scoped>
.op-toggle {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.45rem;
}

.op-toggle button {
  padding: 0.45rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-strong);
  background: var(--bg-elevated);
  font-weight: 600;
  font-size: 0.85rem;
}

.op-toggle button.active {
  border-color: var(--accent);
  background: var(--accent-soft);
  color: var(--accent);
}
</style>
