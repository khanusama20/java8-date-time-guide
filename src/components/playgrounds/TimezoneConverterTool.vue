<script setup>
import { ref, computed } from 'vue'
import PlaygroundShell from './PlaygroundShell.vue'
import { curatedTimeZones, getAllZoneIds } from '@/data/timezones'
import {
  parseLocalDateTimeInput,
  zonedLocalToUtcMs,
  formatInTimeZone,
  formatOffset
} from '@/utils/dateEngine'
import { genTimezoneCode } from '@/utils/javaCodeGen'

const allZones = getAllZoneIds()
const sourceInput = ref('2025-03-15T09:30:00')
const sourceZone = ref('America/New_York')
const mode = ref('instant') // 'instant' | 'local'
const targetZones = ref(['UTC', 'Europe/London', 'Asia/Kolkata', 'Asia/Tokyo'])
const newTarget = ref('Australia/Sydney')

const parsedLdt = computed(() => parseLocalDateTimeInput(sourceInput.value))
const sourceUtcMs = computed(() => {
  if (!parsedLdt.value) return null
  return zonedLocalToUtcMs(parsedLdt.value, sourceZone.value)
})

const sourceFormatted = computed(() => {
  if (sourceUtcMs.value === null) return null
  return formatInTimeZone(sourceUtcMs.value, sourceZone.value)
})

const convertedList = computed(() => {
  if (!parsedLdt.value || sourceUtcMs.value === null || !sourceFormatted.value) return []
  return targetZones.value.map((zoneId) => {
    const targetMs = mode.value === 'instant'
      ? sourceUtcMs.value
      : zonedLocalToUtcMs(parsedLdt.value, zoneId)
    const info = formatInTimeZone(targetMs, zoneId)
    const deltaMin = info.offsetMinutes - sourceFormatted.value.offsetMinutes
    const deltaSign = deltaMin >= 0 ? '+' : '-'
    const absD = Math.abs(deltaMin)
    const deltaText = `${deltaSign}${Math.floor(absD / 60)}h${absD % 60 ? ` ${absD % 60}m` : ''}`
    const dayShift = info.ymd === sourceFormatted.value.ymd ? '' : (info.ymd > sourceFormatted.value.ymd ? 'Next day' : 'Prev day')
    return {
      zoneId,
      ...info,
      deltaText,
      dayShift
    }
  })
})

function addTarget() {
  if (targetZones.value.length >= 4) return
  if (!targetZones.value.includes(newTarget.value)) {
    targetZones.value = [...targetZones.value, newTarget.value]
  }
}

function removeTarget(z) {
  if (targetZones.value.length <= 1) return
  targetZones.value = targetZones.value.filter((item) => item !== z)
}

const javaCode = computed(() => {
  const ldt = parsedLdt.value || { year: 2025, month: 3, day: 15, hour: 9, minute: 30, second: 0 }
  return genTimezoneCode(ldt, sourceZone.value, targetZones.value, mode.value)
})
</script>

<template>
  <PlaygroundShell
    title="Timezone Converter"
    description="Convert date/time across up to 4 IANA time zones and compare withZoneSameInstant vs withZoneSameLocal."
    badge="ZoneId / ZonedDateTime"
    :java-code="javaCode"
  >
    <template #controls>
      <div class="field">
        <label for="tz-dt">Source Date &amp; Time</label>
        <input id="tz-dt" v-model="sourceInput" type="datetime-local" step="1" />
      </div>

      <div class="field">
        <label for="tz-src">Source ZoneId</label>
        <select id="tz-src" v-model="sourceZone">
          <option v-for="z in allZones" :key="z" :value="z">{{ z }}</option>
        </select>
        <div class="chip-row">
          <button
            v-for="cz in curatedTimeZones.slice(0, 4)"
            :key="cz.id"
            type="button"
            class="preset-chip"
            :class="{ active: sourceZone === cz.id }"
            @click="sourceZone = cz.id"
          >
            {{ cz.id }}
          </button>
        </div>
      </div>

      <div class="field">
        <label>Conversion Mode</label>
        <div class="mode-toggle">
          <button type="button" :class="{ active: mode === 'instant' }" @click="mode = 'instant'">
            Same Instant
          </button>
          <button type="button" :class="{ active: mode === 'local' }" @click="mode = 'local'">
            Same Local Clock
          </button>
        </div>
      </div>

      <div class="field">
        <label for="tz-add">Target Zones (max 4)</label>
        <div class="add-zone-row">
          <select id="tz-add" v-model="newTarget">
            <option v-for="z in allZones" :key="z" :value="z">{{ z }}</option>
          </select>
          <button type="button" class="add-btn" :disabled="targetZones.length >= 4" @click="addTarget">Add</button>
        </div>
        <div class="chip-row">
          <span v-for="z in targetZones" :key="z" class="zone-pill">
            {{ z }}
            <button v-if="targetZones.length > 1" type="button" aria-label="Remove zone" @click="removeTarget(z)">×</button>
          </span>
        </div>
      </div>
    </template>

    <template #result>
      <div v-if="!sourceFormatted" class="pg-error">Please enter a valid date and time.</div>
      <template v-else>
        <div class="result-hero">
          <div class="result-hero-label">Source ({{ sourceZone }})</div>
          <div class="result-hero-value">{{ sourceFormatted.timeText }}</div>
          <div class="tz-meta">
            {{ sourceFormatted.dateText }} • UTC{{ formatOffset(sourceFormatted.offsetMinutes) }} • {{ sourceFormatted.zoneShort }}
            <span v-if="sourceFormatted.isDst" class="dst-tag">DST Active</span>
          </div>
        </div>

        <div class="tz-results">
          <div v-for="item in convertedList" :key="item.zoneId" class="tz-row">
            <div class="tz-row-left">
              <div class="tz-name">{{ item.zoneId }}</div>
              <div class="tz-sub">
                {{ item.dateText }} • UTC{{ item.offsetText }} ({{ item.deltaText }})
              </div>
            </div>
            <div class="tz-row-right">
              <div class="tz-time">{{ item.timeText }}</div>
              <div class="tz-badges">
                <span v-if="item.dayShift" class="day-badge">{{ item.dayShift }}</span>
                <span v-if="item.isDst" class="dst-tag">DST</span>
              </div>
            </div>
          </div>
        </div>

        <div v-if="mode === 'local'" class="pg-warn">
          <code>withZoneSameLocal</code> keeps the wall-clock text identical and swaps the zone label — changing the actual instant on Earth!
        </div>
      </template>
    </template>
  </PlaygroundShell>
</template>

<style scoped>
.mode-toggle {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.45rem;
}

.mode-toggle button {
  padding: 0.45rem 0.6rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-strong);
  background: var(--bg-elevated);
  font-size: 0.82rem;
  font-weight: 600;
}

.mode-toggle button.active {
  border-color: var(--accent);
  background: var(--accent-soft);
  color: var(--accent);
}

.add-zone-row {
  display: flex;
  gap: 0.45rem;
  min-width: 0;
}

.add-zone-row select {
  flex: 1;
  min-width: 0;
}

.add-btn {
  flex-shrink: 0;
  padding: 0 0.9rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--accent);
  background: var(--accent);
  color: #ffffff;
  font-weight: 600;
  font-size: 0.84rem;
}

[data-theme='dark'] .add-btn {
  color: #0b1120;
}

.add-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.zone-pill {
  max-width: 100%;
  overflow-wrap: anywhere;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.18rem 0.5rem;
  border-radius: 999px;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
}

.zone-pill button {
  border: none;
  background: transparent;
  color: var(--text-muted);
  font-size: 0.9rem;
  line-height: 1;
  padding: 0;
}

.tz-meta {
  margin-top: 0.25rem;
  font-size: 0.78rem;
  color: var(--text-muted);
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.tz-results {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}

.tz-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  padding: 0.65rem 0.8rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-subtle);
  background: var(--bg-elevated);
}

.tz-row-left {
  min-width: 0;
  overflow-wrap: anywhere;
}

.tz-name {
  font-family: var(--font-mono);
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--text-primary);
}

.tz-sub {
  font-size: 0.74rem;
  color: var(--text-muted);
}

.tz-row-right {
  text-align: right;
  flex-shrink: 0;
}

.tz-time {
  font-family: var(--font-mono);
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--accent);
}

.tz-badges {
  display: flex;
  justify-content: flex-end;
  gap: 0.3rem;
  margin-top: 0.15rem;
}

.dst-tag,
.day-badge {
  padding: 0.05rem 0.36rem;
  border-radius: 4px;
  font-size: 0.65rem;
  font-weight: 700;
}

.dst-tag {
  background: var(--warning-bg);
  color: var(--warning-text);
  border: 1px solid var(--warning-border);
}

.day-badge {
  background: var(--accent-soft);
  color: var(--accent);
  border: 1px solid var(--accent-border);
}

@media (max-width: 520px) {
  .tz-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.4rem;
  }
  .tz-row-right {
    text-align: left;
  }
  .tz-badges {
    justify-content: flex-start;
  }
}
</style>
