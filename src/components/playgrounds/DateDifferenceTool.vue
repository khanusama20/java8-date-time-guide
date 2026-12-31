<script setup>
import { ref, computed } from 'vue'
import PlaygroundShell from './PlaygroundShell.vue'
import { parseLocalDate, addDays, periodBetween, daysBetween, formatIsoPeriod } from '@/utils/dateEngine'
import { countWorkingDays } from '@/utils/workingDays'
import { genDateDifferenceCode } from '@/utils/javaCodeGen'

const startInput = ref('2025-01-10')
const endInput = ref('2025-04-25')
const includeEnd = ref(false)
const holidaysText = ref('2025-01-26\n2025-03-14')

const start = computed(() => parseLocalDate(startInput.value))
const end = computed(() => parseLocalDate(endInput.value))

const effectiveEnd = computed(() => {
  if (!end.value) return null
  return includeEnd.value ? addDays(end.value, 1) : end.value
})

const calc = computed(() => {
  if (!start.value || !effectiveEnd.value) return null
  const period = periodBetween(start.value, effectiveEnd.value)
  const totalDays = daysBetween(start.value, effectiveEnd.value)
  const holidays = holidaysText.value
    .split(/[\n,]+/)
    .map((s) => s.trim())
    .filter(Boolean)
  const working = countWorkingDays(start.value, end.value, holidays, includeEnd.value)
  return { period, totalDays, totalWeeks: (totalDays / 7).toFixed(1), working }
})

const javaCode = computed(() => {
  const s = start.value || { year: 2025, month: 1, day: 10 }
  const e = end.value || { year: 2025, month: 4, day: 25 }
  return genDateDifferenceCode(s, e, includeEnd.value)
})
</script>

<template>
  <PlaygroundShell
    title="Date Difference Calculator"
    description="Compute exact calendar difference (Period), total days, and working days between two dates."
    badge="Period / LocalDate"
    :java-code="javaCode"
  >
    <template #controls>
      <div class="field-row">
        <div class="field">
          <label for="diff-start">Start Date</label>
          <input id="diff-start" v-model="startInput" type="date" />
        </div>
        <div class="field">
          <label for="diff-end">End Date</label>
          <input id="diff-end" v-model="endInput" type="date" />
        </div>
      </div>

      <label class="checkbox-row">
        <input v-model="includeEnd" type="checkbox" />
        <span>Include end date (adds +1 day to calculation)</span>
      </label>

      <div class="field" style="margin-top: 0.85rem;">
        <label for="diff-holidays">Optional Holidays to Exclude (YYYY-MM-DD, comma or newline)</label>
        <textarea id="diff-holidays" v-model="holidaysText" rows="3" placeholder="2025-03-14" />
      </div>
    </template>

    <template #result>
      <div v-if="!calc" class="pg-error">Please enter valid start and end dates.</div>
      <template v-else>
        <div class="result-hero">
          <div class="result-hero-label">Calendar Period</div>
          <div class="result-hero-value">
            {{ calc.period.years }}y {{ calc.period.months }}m {{ calc.period.days }}d
          </div>
          <div class="iso-sub">ISO-8601: <code>{{ formatIsoPeriod(calc.period) }}</code></div>
        </div>

        <div class="stat-grid">
          <div class="stat-card">
            <div class="stat-label">Total Days</div>
            <div class="stat-value">{{ calc.totalDays }}</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Working Days (Mon–Fri)</div>
            <div class="stat-value">{{ calc.working.workingDays }}</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Approx. Weeks</div>
            <div class="stat-value">{{ calc.totalWeeks }}</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Weekends / Holidays Excluded</div>
            <div class="stat-value">{{ calc.working.weekendDays }} / {{ calc.working.holidayHits }}</div>
          </div>
        </div>

        <div v-if="calc.period.isNegative" class="pg-warn">
          Start date is after End date — matching Java 8's directional <code>Period.between</code>, the result is negative.
        </div>
      </template>
    </template>
  </PlaygroundShell>
</template>

<style scoped>
.checkbox-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.84rem;
  color: var(--text-secondary);
  cursor: pointer;
}

.checkbox-row input {
  width: auto;
  accent-color: var(--accent);
}

.iso-sub {
  margin-top: 0.25rem;
  font-size: 0.78rem;
  color: var(--text-muted);
}
</style>
