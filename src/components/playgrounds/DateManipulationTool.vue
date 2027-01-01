<script setup>
import { ref, computed } from 'vue'
import { Plus, Trash2 } from 'lucide-vue-next'
import PlaygroundShell from './PlaygroundShell.vue'
import {
  parseLocalDate,
  formatLocalDate,
  addDays,
  addMonths,
  addYears,
  withDayOfMonth,
  firstDayOfMonth,
  lastDayOfMonth,
  nextDayOfWeek,
  getDayOfWeekName,
  isLeapYear,
  compareLocalDates
} from '@/utils/dateEngine'
import { genManipulationCode } from '@/utils/javaCodeGen'

const seedInput = ref('2025-01-31')
const compareInput = ref('2025-04-01')
let nextId = 3
const steps = ref([
  { id: 1, op: 'plusMonths', value: 1 },
  { id: 2, op: 'lastDayOfMonth', value: 0 }
])

const opOptions = [
  { value: 'plusDays', label: 'plusDays(n)', hasValue: true },
  { value: 'minusDays', label: 'minusDays(n)', hasValue: true },
  { value: 'plusWeeks', label: 'plusWeeks(n)', hasValue: true },
  { value: 'plusMonths', label: 'plusMonths(n)', hasValue: true },
  { value: 'minusMonths', label: 'minusMonths(n)', hasValue: true },
  { value: 'plusYears', label: 'plusYears(n)', hasValue: true },
  { value: 'minusYears', label: 'minusYears(n)', hasValue: true },
  { value: 'withDayOfMonth', label: 'withDayOfMonth(d)', hasValue: true },
  { value: 'firstDayOfMonth', label: 'firstDayOfMonth()', hasValue: false },
  { value: 'lastDayOfMonth', label: 'lastDayOfMonth()', hasValue: false },
  { value: 'nextDow', label: 'next(DayOfWeek)', hasValue: 'dow' }
]

const dowLabels = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

function opMeta(op) {
  return opOptions.find((o) => o.value === op) || opOptions[0]
}

function addStep() {
  steps.value.push({ id: nextId++, op: 'plusDays', value: 7 })
}

function removeStep(id) {
  steps.value = steps.value.filter((s) => s.id !== id)
}

function applyStep(ld, step) {
  const n = Math.trunc(Number(step.value) || 0)
  switch (step.op) {
    case 'plusDays': return addDays(ld, n)
    case 'minusDays': return addDays(ld, -n)
    case 'plusWeeks': return addDays(ld, n * 7)
    case 'plusMonths': return addMonths(ld, n)
    case 'minusMonths': return addMonths(ld, -n)
    case 'plusYears': return addYears(ld, n)
    case 'minusYears': return addYears(ld, -n)
    case 'withDayOfMonth': return withDayOfMonth(ld, n || 1)
    case 'firstDayOfMonth': return firstDayOfMonth(ld)
    case 'lastDayOfMonth': return lastDayOfMonth(ld)
    case 'nextDow': return nextDayOfWeek(ld, n % 7)
    default: return ld
  }
}

const seedDate = computed(() => parseLocalDate(seedInput.value))
const compareDate = computed(() => parseLocalDate(compareInput.value))

const trace = computed(() => {
  if (!seedDate.value) return []
  const rows = [{ label: 'original', date: seedDate.value }]
  let cur = seedDate.value
  for (const s of steps.value) {
    cur = applyStep(cur, s)
    const meta = opMeta(s.op)
    const label = s.op === 'nextDow'
      ? `next(${dowLabels[s.value] || 'Monday'})`
      : meta.hasValue ? `${s.op}(${s.value})` : meta.label
    rows.push({ label, date: cur })
  }
  return rows
})

const finalDate = computed(() => (trace.value.length ? trace.value[trace.value.length - 1].date : null))
const cmp = computed(() => {
  if (!finalDate.value || !compareDate.value) return null
  const c = compareLocalDates(finalDate.value, compareDate.value)
  return {
    isBefore: c < 0,
    isAfter: c > 0,
    isEqual: c === 0
  }
})

const javaCode = computed(() => {
  const s = seedDate.value || { year: 2025, month: 1, day: 31 }
  return genManipulationCode(s, steps.value, compareDate.value)
})
</script>

<template>
  <PlaygroundShell
    title="Date Manipulation Playground"
    description="Build an immutable Java 8 LocalDate method chain step by step and compare against a target date."
    badge="Method Chaining"
    :java-code="javaCode"
  >
    <template #controls>
      <div class="field-row">
        <div class="field">
          <label for="man-seed">Starting LocalDate</label>
          <input id="man-seed" v-model="seedInput" type="date" />
        </div>
        <div class="field">
          <label for="man-cmp">Compare Against (Optional)</label>
          <input id="man-cmp" v-model="compareInput" type="date" />
        </div>
      </div>

      <div class="steps-head">
        <span>Chained Operations</span>
        <button type="button" class="add-step-btn" @click="addStep">
          <Plus :size="13" /> Add Step
        </button>
      </div>

      <div class="steps-list">
        <div v-for="(step, idx) in steps" :key="step.id" class="step-row">
          <span class="step-idx">{{ idx + 1 }}</span>
          <select v-model="step.op" aria-label="Operation">
            <option v-for="opt in opOptions" :key="opt.value" :value="opt.value">{{ opt.label }}</option>
          </select>
          <input
            v-if="opMeta(step.op).hasValue === true"
            v-model.number="step.value"
            type="number"
            class="step-val"
            aria-label="Value"
          />
          <select
            v-else-if="opMeta(step.op).hasValue === 'dow'"
            v-model.number="step.value"
            class="step-val-dow"
            aria-label="Day of week"
          >
            <option v-for="(d, i) in dowLabels" :key="d" :value="i">{{ d }}</option>
          </select>
          <button type="button" class="del-btn" aria-label="Remove step" @click="removeStep(step.id)">
            <Trash2 :size="14" />
          </button>
        </div>
        <p v-if="!steps.length" class="no-steps">No operations added. Click "Add Step" to chain methods.</p>
      </div>
    </template>

    <template #result>
      <div v-if="!finalDate" class="pg-error">Please enter a valid starting date.</div>
      <template v-else>
        <div class="result-hero">
          <div class="result-hero-label">Final Result (Original Unchanged: {{ formatLocalDate(seedDate) }})</div>
          <div class="result-hero-value">{{ formatLocalDate(finalDate) }}</div>
          <div class="meta-line">
            {{ getDayOfWeekName(finalDate) }} • {{ isLeapYear(finalDate.year) ? 'Leap year' : 'Common year' }}
          </div>
        </div>

        <div class="trace-box">
          <div class="trace-title">Immutable Step-by-Step Trace</div>
          <div v-for="(row, idx) in trace" :key="idx" class="trace-row">
            <span class="trace-op"><code>{{ row.label }}</code></span>
            <span class="trace-arrow">→</span>
            <span class="trace-val"><code>{{ formatLocalDate(row.date) }}</code></span>
          </div>
        </div>

        <div v-if="cmp" class="stat-grid" style="margin-top: 0.75rem;">
          <div class="stat-card">
            <div class="stat-label">isBefore(target)</div>
            <div class="stat-value">{{ cmp.isBefore }}</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">isAfter(target)</div>
            <div class="stat-value">{{ cmp.isAfter }}</div>
          </div>
        </div>
      </template>
    </template>
  </PlaygroundShell>
</template>

<style scoped>
.steps-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 0.85rem 0 0.5rem;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--text-secondary);
}

.add-step-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.25rem 0.6rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--accent);
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 0.76rem;
  font-weight: 600;
}

.steps-list {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.step-row {
  display: grid;
  grid-template-columns: 20px minmax(0, 1fr) auto 32px;
  align-items: center;
  gap: 0.4rem;
}

.step-row:not(:has(.step-val)):not(:has(.step-val-dow)) {
  grid-template-columns: 20px minmax(0, 1fr) 32px;
}

.step-idx {
  width: 20px;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--text-faint);
  text-align: center;
}

.step-row select,
.step-row input {
  width: 100%;
  padding: 0.38rem 0.5rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-strong);
  background: var(--bg-elevated);
  font-size: 0.82rem;
  min-width: 0;
}

.step-val {
  width: 72px;
}

.step-val-dow {
  width: 118px;
}

.del-btn {
  padding: 0.35rem;
  border: none;
  background: transparent;
  color: var(--text-muted);
  border-radius: var(--radius-sm);
}

.del-btn:hover {
  color: var(--mistake-text);
  background: var(--mistake-bg);
}

.no-steps {
  font-size: 0.82rem;
  color: var(--text-muted);
}

.meta-line {
  margin-top: 0.2rem;
  font-size: 0.78rem;
  color: var(--text-muted);
}

.trace-box {
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-sm);
  background: var(--bg-elevated);
  overflow: hidden;
}

.trace-title {
  padding: 0.4rem 0.75rem;
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--text-muted);
  background: var(--bg-surface);
  border-bottom: 1px solid var(--border-subtle);
}

.trace-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto auto;
  align-items: center;
  gap: 0.5rem;
  padding: 0.45rem 0.7rem;
  font-size: 0.8rem;
  border-bottom: 1px solid var(--border-subtle);
  overflow-wrap: anywhere;
}

.trace-row:last-child {
  border-bottom: none;
  background: var(--accent-soft);
}

.trace-arrow {
  color: var(--text-faint);
}

@media (max-width: 520px) {
  .step-row {
    grid-template-columns: 20px minmax(0, 1fr) 34px;
    row-gap: 0.35rem;
  }
  .step-row .step-val,
  .step-row .step-val-dow {
    grid-column: 2 / 4;
    width: 100%;
  }
  .step-row select,
  .step-row input {
    font-size: 16px;
  }
}
</style>
