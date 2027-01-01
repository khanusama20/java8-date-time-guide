<script setup>
import { ref, computed } from 'vue'
import { Copy, Check } from 'lucide-vue-next'
import JsSimulationNotice from './JsSimulationNotice.vue'
import { highlightJavaLite } from '@/utils/highlightJavaLite'
import { copyText } from '@/composables/useCopyCode'

const props = defineProps({
  title: { type: String, required: true },
  description: { type: String, required: true },
  badge: { type: String, default: 'Java 8' },
  javaCode: { type: String, required: true }
})

const copied = ref(false)
const highlightedCode = computed(() => highlightJavaLite(props.javaCode))

async function copyJava() {
  const ok = await copyText(props.javaCode)
  if (ok) {
    copied.value = true
    setTimeout(() => { copied.value = false }, 1800)
  }
}
</script>

<template>
  <div class="pg-shell">
    <header class="pg-head">
      <div class="pg-pills">
        <span class="pill accent">{{ badge }}</span>
        <span class="pill js">JS Browser Preview</span>
      </div>
      <h1>{{ title }}</h1>
      <p>{{ description }}</p>
    </header>

    <JsSimulationNotice class="notice-gap" />

    <div class="pg-grid">
      <section class="pg-panel controls-panel">
        <div class="panel-title">Inputs</div>
        <slot name="controls" />
      </section>

      <section class="pg-panel results-panel">
        <div class="panel-title">Live Browser Result <span class="panel-sub">Computed in JS</span></div>
        <slot name="result" />
      </section>
    </div>

    <div class="code-block pg-java-block">
      <div class="code-block-header">
        <span class="code-block-title">Equivalent Java 8 Reference Code</span>
        <div class="code-block-actions">
          <span class="code-lang-pill">Java 8</span>
          <button type="button" class="copy-btn" :class="{ copied }" @click="copyJava">
            <Check v-if="copied" :size="13" />
            <Copy v-else :size="13" />
            {{ copied ? 'Copied!' : 'Copy' }}
          </button>
        </div>
      </div>
      <div class="code-block-body">
        <pre><code v-html="highlightedCode" /></pre>
      </div>
    </div>
  </div>
</template>

<style scoped>
.pg-shell {
  min-width: 0;
}

.pg-head {
  margin-bottom: 1.15rem;
}

.pg-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-bottom: 0.55rem;
}

.pill {
  padding: 0.14rem 0.5rem;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 600;
}

.pill.accent {
  font-family: var(--font-mono);
  background: var(--accent-soft);
  border: 1px solid var(--accent-border);
  color: var(--accent);
}

.pill.js {
  background: var(--info-bg);
  border: 1px solid rgba(37, 99, 235, 0.28);
  color: var(--info-text);
}

.pg-head h1 {
  font-size: clamp(1.6rem, 3vw, 2.05rem);
  margin-bottom: 0.35rem;
}

.pg-head p {
  color: var(--text-secondary);
  font-size: 0.96rem;
}

.notice-gap {
  margin-bottom: 1.25rem;
}

.pg-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
  gap: 1rem;
  margin-bottom: 1.25rem;
}

.pg-panel {
  min-width: 0;
  padding: 1.15rem;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-subtle);
  background: var(--bg-surface);
}

.panel-title {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.35rem;
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-muted);
  margin-bottom: 0.9rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid var(--border-subtle);
}

.panel-sub {
  font-size: 0.68rem;
  font-weight: 600;
  color: var(--info-text);
  text-transform: none;
  letter-spacing: 0;
}

.pg-java-block {
  margin-top: 0;
}

.copy-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
}

/* Shared helper classes for child playground forms */
:deep(.field) {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  margin-bottom: 0.85rem;
}

:deep(.field:last-child) {
  margin-bottom: 0;
}

:deep(.field label) {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--text-secondary);
}

:deep(.field input),
:deep(.field select),
:deep(.field textarea) {
  width: 100%;
  max-width: 100%;
  min-width: 0;
  padding: 0.48rem 0.68rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-strong);
  background: var(--bg-elevated);
  color: var(--text-primary);
  font-size: 0.88rem;
}

:deep(.field input:focus),
:deep(.field select:focus),
:deep(.field textarea:focus) {
  border-color: var(--accent);
  outline: none;
}

:deep(.field-row) {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 130px), 1fr));
  gap: 0.65rem;
}

:deep(.chip-row) {
  display: flex;
  flex-wrap: wrap;
  gap: 0.38rem;
  margin-top: 0.25rem;
}

:deep(.preset-chip) {
  max-width: 100%;
  padding: 0.26rem 0.58rem;
  border-radius: 999px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-elevated);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--text-secondary);
  overflow-wrap: anywhere;
  text-align: left;
  white-space: normal;
}

:deep(.preset-chip:hover),
:deep(.preset-chip.active) {
  border-color: var(--accent);
  background: var(--accent-soft);
  color: var(--accent);
}

:deep(.result-hero) {
  padding: 0.9rem 1rem;
  border-radius: var(--radius-sm);
  background: var(--bg-elevated);
  border: 1px solid var(--accent-border);
  margin-bottom: 0.85rem;
}

:deep(.result-hero-label) {
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--accent);
}

:deep(.result-hero-value) {
  margin-top: 0.2rem;
  font-family: var(--font-mono);
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text-primary);
  word-break: break-word;
}

:deep(.stat-grid) {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 145px), 1fr));
  gap: 0.55rem;
}

:deep(.stat-card) {
  min-width: 0;
  padding: 0.65rem 0.75rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-subtle);
  background: var(--bg-elevated);
  overflow-wrap: break-word;
}

:deep(.stat-label) {
  font-size: 0.72rem;
  color: var(--text-muted);
}

:deep(.stat-value) {
  margin-top: 0.12rem;
  font-family: var(--font-mono);
  font-size: 0.96rem;
  font-weight: 700;
  color: var(--text-primary);
}

:deep(.pg-error) {
  padding: 0.6rem 0.8rem;
  border-radius: var(--radius-sm);
  background: var(--mistake-bg);
  border: 1px solid var(--mistake-border);
  color: var(--mistake-text);
  font-size: 0.83rem;
}

:deep(.pg-warn) {
  margin-top: 0.65rem;
  padding: 0.55rem 0.75rem;
  border-radius: var(--radius-sm);
  background: var(--warning-bg);
  border: 1px solid var(--warning-border);
  color: var(--warning-text);
  font-size: 0.8rem;
}

@media (max-width: 820px) {
  .pg-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .pg-panel {
    padding: 0.9rem;
  }
  :deep(.field input),
  :deep(.field select),
  :deep(.field textarea) {
    font-size: 16px;
  }
  :deep(.result-hero-value) {
    font-size: 1.08rem;
  }
}
</style>
