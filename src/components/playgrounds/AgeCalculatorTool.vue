<script setup>
import { ref, computed } from 'vue'
import PlaygroundShell from './PlaygroundShell.vue'
import { parseLocalDate, calculateAge, formatLocalDate } from '@/utils/dateEngine'
import { genAgeCode } from '@/utils/javaCodeGen'

const today = new Date()
const defaultAsOf = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`

const dobInput = ref('1998-05-20')
const asOfInput = ref(defaultAsOf)

const dob = computed(() => parseLocalDate(dobInput.value))
const asOf = computed(() => parseLocalDate(asOfInput.value))

const age = computed(() => {
  if (!dob.value || !asOf.value) return null
  return calculateAge(dob.value, asOf.value)
})

const javaCode = computed(() => {
  const d = dob.value || { year: 1998, month: 5, day: 20 }
  const a = asOf.value || { year: 2025, month: 3, day: 15 }
  return genAgeCode(d, a)
})
</script>

<template>
  <PlaygroundShell
    title="Age Calculator"
    description="Calculate exact age from date of birth with next-birthday countdown and leap-day awareness."
    badge="LocalDate / Period"
    :java-code="javaCode"
  >
    <template #controls>
      <div class="field">
        <label for="age-dob">Date of Birth</label>
        <input id="age-dob" v-model="dobInput" type="date" />
        <div class="chip-row">
          <button type="button" class="preset-chip" @click="dobInput = '1998-05-20'">1998-05-20</button>
          <button type="button" class="preset-chip" @click="dobInput = '2000-02-29'">2000-02-29 (Leap!)</button>
        </div>
      </div>

      <div class="field">
        <label for="age-asof">Calculate Age As Of</label>
        <input id="age-asof" v-model="asOfInput" type="date" />
      </div>
    </template>

    <template #result>
      <div v-if="!age" class="pg-error">Please enter valid dates for Date of Birth and Reference Date.</div>
      <div v-else-if="age.period.isNegative" class="pg-error">
        Date of birth is after the reference date (negative period: {{ age.period.years }}y {{ age.period.months }}m {{ age.period.days }}d).
      </div>
      <template v-else>
        <div class="result-hero">
          <div class="result-hero-label">Exact Age</div>
          <div class="result-hero-value">
            {{ age.period.years }} years, {{ age.period.months }} months, {{ age.period.days }} days
          </div>
        </div>

        <div class="stat-grid">
          <div class="stat-card">
            <div class="stat-label">Total Days Lived</div>
            <div class="stat-value">{{ age.totalDays.toLocaleString() }}</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Total Weeks</div>
            <div class="stat-value">{{ age.totalWeeks.toLocaleString() }}</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Day Born</div>
            <div class="stat-value">{{ age.bornDayOfWeek }}</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Next Birthday</div>
            <div class="stat-value">{{ formatLocalDate(age.nextBirthday) }} (in {{ age.daysToNextBirthday }}d)</div>
          </div>
        </div>

        <div v-if="age.isLeapBirthday" class="pg-warn">
          Leap-day birthday (Feb 29): in non-leap years, Java 8's <code>dob.withYear(...)</code> clamps to <strong>Feb 28</strong>.
        </div>
      </template>
    </template>
  </PlaygroundShell>
</template>
