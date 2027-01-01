<script setup>
import { ref, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import { Search, X, CornerDownLeft, FileText, Play } from 'lucide-vue-next'
import { useSearch } from '@/composables/useSearch'

const router = useRouter()
const { isSearchOpen, query, results, openSearch, closeSearch } = useSearch()
const inputRef = ref(null)
const modalRef = ref(null)
const selectedIndex = ref(0)
let lastFocusedEl = null
let previousBodyOverflow = ''

const quickSuggestions = [
  'LocalDate',
  'DateTimeFormatter',
  'Period.between',
  'Duration',
  'withZoneSameInstant',
  'working days',
  'age calculator'
]

function lockBodyScroll() {
  if (typeof document === 'undefined') return
  previousBodyOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
}

function unlockBodyScroll() {
  if (typeof document === 'undefined') return
  document.body.style.overflow = previousBodyOverflow
}

watch(isSearchOpen, async (open) => {
  if (open) {
    lastFocusedEl = document.activeElement instanceof HTMLElement ? document.activeElement : null
    lockBodyScroll()
    selectedIndex.value = 0
    await nextTick()
    inputRef.value?.focus()
  } else {
    unlockBodyScroll()
    await nextTick()
    lastFocusedEl?.focus?.()
    lastFocusedEl = null
  }
})

watch(results, () => {
  selectedIndex.value = 0
})

function goTo(route) {
  lastFocusedEl = null
  closeSearch()
  router.push(route)
}

function handleKeydown(e) {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    if (isSearchOpen.value) closeSearch()
    else openSearch()
    return
  }
  if (!isSearchOpen.value) return
  if (e.key === 'Escape') {
    closeSearch()
  } else if (e.key === 'Tab' && modalRef.value) {
    const focusables = modalRef.value.querySelectorAll(
      'button:not([disabled]), input:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
    )
    if (!focusables.length) return
    const first = focusables[0]
    const last = focusables[focusables.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  } else if (e.key === 'ArrowDown' && results.value.length) {
    e.preventDefault()
    selectedIndex.value = (selectedIndex.value + 1) % results.value.length
  } else if (e.key === 'ArrowUp' && results.value.length) {
    e.preventDefault()
    selectedIndex.value = (selectedIndex.value - 1 + results.value.length) % results.value.length
  } else if (e.key === 'Enter' && results.value[selectedIndex.value]) {
    e.preventDefault()
    goTo(results.value[selectedIndex.value].route)
  }
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
  if (isSearchOpen.value) unlockBodyScroll()
})
</script>

<template>
  <Teleport to="body">
    <div v-if="isSearchOpen" class="search-overlay" role="dialog" aria-modal="true" aria-label="Search documentation" @click.self="closeSearch">
      <div ref="modalRef" class="search-modal">
        <div class="search-input-row">
          <Search :size="18" class="search-icon" />
          <input
            ref="inputRef"
            v-model="query"
            type="search"
            class="search-input"
            placeholder="Search classes, methods (e.g. ofPattern, withZoneSameInstant), or use cases..."
            aria-label="Search query"
          />
          <button class="close-btn" type="button" aria-label="Close search" @click="closeSearch">
            <X :size="18" />
          </button>
        </div>

        <div class="search-body">
          <div v-if="!query.trim()" class="search-empty">
            <p class="empty-label">Popular searches</p>
            <div class="suggestion-chips">
              <button
                v-for="s in quickSuggestions"
                :key="s"
                type="button"
                class="chip"
                @click="query = s"
              >
                {{ s }}
              </button>
            </div>
          </div>

          <ul v-else-if="results.length" class="results-list">
            <li v-for="(item, idx) in results" :key="item.route">
              <button
                type="button"
                class="result-item"
                :class="{ selected: idx === selectedIndex }"
                @mouseenter="selectedIndex = idx"
                @click="goTo(item.route)"
              >
                <span class="result-icon">
                  <Play v-if="item.section === 'playgrounds'" :size="15" />
                  <FileText v-else :size="15" />
                </span>
                <span class="result-main">
                  <span class="result-title-row">
                    <span class="result-title">{{ item.title }}</span>
                    <span class="result-module">{{ item.module }}</span>
                  </span>
                  <span v-if="item.description" class="result-desc">{{ item.description }}</span>
                </span>
                <CornerDownLeft v-if="idx === selectedIndex" :size="14" class="enter-icon" />
              </button>
            </li>
          </ul>

          <div v-else class="search-no-results">
            No results found for <strong>"{{ query }}"</strong>. Try searching for a class name like <code>LocalDate</code> or a method like <code>between</code>.
          </div>
        </div>

        <div class="search-footer">
          <span><kbd>↑</kbd><kbd>↓</kbd> navigate</span>
          <span><kbd>Enter</kbd> open</span>
          <span><kbd>Esc</kbd> close</span>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.search-overlay {
  position: fixed;
  inset: 0;
  z-index: 100;
  background: rgba(15, 23, 42, 0.55);
  backdrop-filter: blur(4px);
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 10vh 1rem 1rem;
}

.search-modal {
  width: 100%;
  max-width: 620px;
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-subtle);
  background: var(--bg-elevated);
  box-shadow: var(--shadow-lg);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  max-height: 75vh;
  max-height: 82dvh;
}

.search-input-row {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.85rem 1rem;
  border-bottom: 1px solid var(--border-subtle);
}

.search-icon {
  color: var(--accent);
  flex-shrink: 0;
}

.search-input {
  flex: 1;
  min-width: 0;
  border: none;
  background: transparent;
  font-size: 0.98rem;
  color: var(--text-primary);
  outline: none;
}

.close-btn {
  border: none;
  background: transparent;
  color: var(--text-muted);
  padding: 0.25rem;
  border-radius: var(--radius-sm);
}

.close-btn:hover {
  background: var(--bg-hover);
  color: var(--text-primary);
}

.search-body {
  overflow-y: auto;
  padding: 0.75rem;
}

.search-empty {
  padding: 0.5rem 0.25rem 0.75rem;
}

.empty-label {
  font-size: 0.76rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-muted);
  margin-bottom: 0.65rem;
}

.suggestion-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.chip {
  padding: 0.32rem 0.65rem;
  border-radius: 999px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  font-size: 0.8rem;
  font-family: var(--font-mono);
  color: var(--text-secondary);
}

.chip:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.results-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.result-item {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.65rem 0.75rem;
  border-radius: var(--radius-sm);
  border: 1px solid transparent;
  background: transparent;
  text-align: left;
}

.result-item.selected {
  background: var(--accent-soft);
  border-color: var(--accent-border);
}

.result-icon {
  color: var(--accent);
  flex-shrink: 0;
}

.result-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 0.12rem;
}

.result-title-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.result-title {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--text-primary);
}

.result-module {
  font-size: 0.7rem;
  font-family: var(--font-mono);
  padding: 0.08rem 0.38rem;
  border-radius: 4px;
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  color: var(--text-muted);
}

.result-desc {
  font-size: 0.79rem;
  color: var(--text-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.enter-icon {
  color: var(--accent);
  flex-shrink: 0;
}

.search-no-results {
  padding: 1.5rem 0.5rem;
  text-align: center;
  font-size: 0.88rem;
  color: var(--text-muted);
}

.search-footer {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.25rem;
  padding: 0.55rem 1rem;
  border-top: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  font-size: 0.74rem;
  color: var(--text-muted);
}

.search-footer kbd {
  padding: 0.05rem 0.32rem;
  margin-right: 0.25rem;
  border-radius: 4px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-elevated);
  font-size: 0.68rem;
}

@media (max-width: 640px) {
  .search-overlay {
    padding: 3.5vh 0.75rem 0.75rem;
  }
  .search-modal {
    max-height: 88dvh;
    border-radius: var(--radius-md);
  }
  .search-input {
    font-size: 16px;
  }
  .result-desc {
    white-space: normal;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }
}

@media (max-width: 480px) {
  .search-footer {
    display: none;
  }
}
</style>
