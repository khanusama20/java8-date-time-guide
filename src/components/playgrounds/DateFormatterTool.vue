<script setup>
import { ref, computed } from 'vue'
import PlaygroundShell from './PlaygroundShell.vue'
import { parseLocalDateTimeInput } from '@/utils/dateEngine'
import { previewJavaPattern } from '@/utils/javaPatternPreview'
import { genFormatterCode } from '@/utils/javaCodeGen'

const dateTimeInput = ref('2025-03-15T14:05:09')
const pattern = ref("EEEE, dd MMM yyyy 'at' hh:mm a")
const locale = ref('en-US')

const presets = [
  'dd/MM/yyyy',
  'MMM dd, yyyy',
  'yyyy-MM-dd HH:mm:ss',
  'EEE, dd MMM yyyy',
  "EEEE, dd MMM yyyy 'at' hh:mm a",
  'dd-MM-yyyy hh:mm:ss a',
  'YYYY-MM-dd'
]

const parsed = computed(() => parseLocalDateTimeInput(dateTimeInput.value))
const preview = computed(() => {
  if (!parsed.value) return null
  return previewJavaPattern(parsed.value, pattern.value, locale.value)
})

const javaCode = computed(() => {
  const safe = parsed.value || { year: 2025, month: 3, day: 15, hour: 14, minute: 5, second: 9 }
  return genFormatterCode(safe, pattern.value, locale.value)
})
</script>

<template>
  <PlaygroundShell
    title="Date Formatter Playground"
    description="Enter a date/time and experiment with Java 8 DateTimeFormatter pattern letters and locales."
    badge="DateTimeFormatter"
    :java-code="javaCode"
  >
    <template #controls>
      <div class="field">
        <label for="fmt-dt">Date &amp; Time</label>
        <input id="fmt-dt" v-model="dateTimeInput" type="datetime-local" step="1" />
      </div>

      <div class="field">
        <label for="fmt-pattern">Pattern String</label>
        <input id="fmt-pattern" v-model="pattern" type="text" placeholder="e.g. dd/MM/yyyy HH:mm" />
        <div class="chip-row">
          <button
            v-for="p in presets"
            :key="p"
            type="button"
            class="preset-chip"
            :class="{ active: pattern === p }"
            @click="pattern = p"
          >
            {{ p }}
          </button>
        </div>
      </div>

      <div class="field">
        <label for="fmt-locale">Locale</label>
        <select id="fmt-locale" v-model="locale">
          <option value="en-US">en-US (Locale.US)</option>
          <option value="en-GB">en-GB (Locale.UK)</option>
          <option value="fr-FR">fr-FR (Locale.FRENCH)</option>
          <option value="de-DE">de-DE (Locale.GERMAN)</option>
          <option value="ja-JP">ja-JP (Locale.JAPANESE)</option>
          <option value="hi-IN">hi-IN (Hindi / India)</option>
        </select>
      </div>
    </template>

    <template #result>
      <div v-if="!parsed" class="pg-error">Please enter a valid date and time value.</div>
      <template v-else>
        <div class="result-hero">
          <div class="result-hero-label">Formatted Output (JS Preview)</div>
          <div class="result-hero-value">{{ preview.output || '(empty pattern)' }}</div>
        </div>

        <div v-if="preview.warnings.length" class="pg-warn">
          <div v-for="(w, i) in preview.warnings" :key="i">⚠ {{ w }}</div>
        </div>

        <div v-if="preview.tokens.length" class="token-table-wrap">
          <table class="token-table">
            <thead>
              <tr>
                <th>Token</th>
                <th>Preview</th>
                <th>Meaning</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(t, i) in preview.tokens" :key="i">
                <td><code>{{ t.token }}</code></td>
                <td><code>{{ t.value }}</code></td>
                <td>{{ t.meaning }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </template>
    </template>
  </PlaygroundShell>
</template>

<style scoped>
.token-table-wrap {
  margin-top: 0.75rem;
  max-width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-sm);
}

.token-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.8rem;
  text-align: left;
}

.token-table th,
.token-table td {
  padding: 0.42rem 0.65rem;
  border-bottom: 1px solid var(--border-subtle);
}

.token-table thead {
  background: var(--bg-elevated);
}

.token-table tbody tr:last-child td {
  border-bottom: none;
}
</style>
