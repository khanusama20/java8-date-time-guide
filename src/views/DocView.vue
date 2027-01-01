<script setup>
import { ref, computed, watch, nextTick, onBeforeUnmount } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { Clock, List, ChevronDown } from 'lucide-vue-next'
import RightToc from '@/components/layout/RightToc.vue'
import DocFooterNav from '@/components/layout/DocFooterNav.vue'
import DocRenderer from '@/components/docs/DocRenderer.vue'
import { getPrevNext } from '@/config/navigation'
import { normalizePath } from '@/router'
import { useTocSpy } from '@/composables/useTocSpy'

// Lazy-loaded Vite chunk map + persistent in-memory cache across navigations
const docModules = import.meta.glob('/src/content/**/*.md')
const pageCache = new Map()

const route = useRoute()
const hasContent = ref(false)
const isFetching = ref(false)
const notFound = ref(false)
const pageData = ref({ frontmatter: {}, toc: [], html: '' })
const mobileTocOpen = ref(false)

let activeRequestId = 0
let fetchDelayTimer = null

const { activeId, observeHeadings } = useTocSpy()

function resolveFileKey(path) {
  const clean = normalizePath(path)
  if (clean === '/use-cases') return '/src/content/use-cases/overview.md'
  return `/src/content${clean}.md`
}

function updateDocumentTitle(fm) {
  if (fm?.title) {
    document.title = `${fm.title} — Java 8 DateTime Docs`
  }
}

async function scrollToHashIfPresent(hash) {
  if (!hash) return
  await nextTick()
  const id = decodeURIComponent(hash.replace(/^#/, ''))
  const el = document.getElementById(id)
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - 76
    window.scrollTo({ top: Math.max(0, top), behavior: 'auto' })
  }
}

function applyPage(data, hash) {
  pageData.value = data
  hasContent.value = true
  notFound.value = false
  updateDocumentTitle(data.frontmatter)
  nextTick(() => {
    observeHeadings(data.toc || [])
    scrollToHashIfPresent(hash)
  })
}

async function loadPage(path) {
  const requestId = ++activeRequestId
  mobileTocOpen.value = false
  if (fetchDelayTimer) {
    clearTimeout(fetchDelayTimer)
    fetchDelayTimer = null
  }

  const key = resolveFileKey(path)
  const cached = pageCache.get(key)
  if (cached) {
    isFetching.value = false
    applyPage(cached, route.hash)
    return
  }

  const loader = docModules[key]
  if (!loader) {
    isFetching.value = false
    notFound.value = true
    document.title = 'Page Not Found — Java 8 DateTime Docs'
    return
  }

  // Show subtle fetching indicator only if load exceeds 120ms (keeps fast switches instant)
  fetchDelayTimer = setTimeout(() => {
    if (requestId === activeRequestId) {
      isFetching.value = true
    }
  }, 120)

  try {
    const mod = await loader()
    // Ignore stale response if user already navigated elsewhere
    if (requestId !== activeRequestId) return

    const data = {
      frontmatter: mod.frontmatter || {},
      toc: mod.toc || [],
      html: mod.html || ''
    }
    pageCache.set(key, data)
    applyPage(data, route.hash)
  } catch (err) {
    if (requestId !== activeRequestId) return
    console.error('Failed to load doc page:', err)
    notFound.value = true
    document.title = 'Page Not Found — Java 8 DateTime Docs'
  } finally {
    if (requestId === activeRequestId) {
      if (fetchDelayTimer) {
        clearTimeout(fetchDelayTimer)
        fetchDelayTimer = null
      }
      isFetching.value = false
    }
  }
}

watch(
  () => normalizePath(route.path),
  (normalized) => loadPage(normalized),
  { immediate: true }
)

onBeforeUnmount(() => {
  if (fetchDelayTimer) {
    clearTimeout(fetchDelayTimer)
    fetchDelayTimer = null
  }
})

const pager = computed(() => getPrevNext(normalizePath(route.path)))
const frontmatter = computed(() => pageData.value.frontmatter || {})
const toc = computed(() => pageData.value.toc || [])

const breadcrumbs = computed(() => {
  const parts = normalizePath(route.path).split('/').filter(Boolean)
  if (!parts.length) return []
  return parts.map((p) =>
    p
      .replace(/-/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase())
  )
})

function onDocRendered() {
  observeHeadings(toc.value)
}
</script>

<template>
  <div class="docs-body" :class="{ 'is-fetching': isFetching }">
    <div v-if="isFetching" class="fetch-bar" role="status" aria-live="polite" aria-label="Loading page" />

    <main class="docs-content">
      <div v-if="notFound" class="doc-missing">
        <h1>Page not found</h1>
        <p>We could not find a documentation page at <code>{{ route.path }}</code>.</p>
        <RouterLink to="/guide/introduction" class="back-link">Go to Introduction →</RouterLink>
      </div>

      <div v-else-if="!hasContent" class="doc-loading">Loading documentation...</div>

      <template v-else>
        <!-- Collapsible inline TOC for tablets/mobile -->
        <div v-if="toc.length" class="mobile-toc-bar">
          <button
            type="button"
            class="mobile-toc-toggle"
            :aria-expanded="mobileTocOpen"
            @click="mobileTocOpen = !mobileTocOpen"
          >
            <span><List :size="15" /> On this page</span>
            <ChevronDown :size="16" :class="{ rotated: mobileTocOpen }" />
          </button>
          <ul v-if="mobileTocOpen" class="mobile-toc-list">
            <li v-for="item in toc" :key="item.id" :class="`level-${item.level}`">
              <a :href="`#${item.id}`" @click="mobileTocOpen = false">{{ item.text }}</a>
            </li>
          </ul>
        </div>

        <div v-if="breadcrumbs.length" class="breadcrumbs">
          <span v-for="(crumb, idx) in breadcrumbs" :key="idx" class="crumb">
            <span v-if="idx > 0" class="sep">/</span>
            <span>{{ crumb }}</span>
          </span>
        </div>

        <header class="doc-header">
          <div class="doc-meta-row">
            <span v-if="frontmatter.module" class="meta-pill module">{{ frontmatter.module }}</span>
            <span v-if="frontmatter.difficulty" class="meta-pill">{{ frontmatter.difficulty }}</span>
            <span class="meta-pill java8">Java 8</span>
            <span v-if="frontmatter.readTime" class="meta-read">
              <Clock :size="13" /> {{ frontmatter.readTime }}
            </span>
          </div>
          <h1 class="doc-title">{{ frontmatter.title }}</h1>
          <p v-if="frontmatter.description" class="doc-lead">{{ frontmatter.description }}</p>
        </header>

        <DocRenderer :html="pageData.html" @rendered="onDocRendered" />

        <DocFooterNav :prev="pager.prev" :next="pager.next" />
      </template>
    </main>

    <RightToc
      v-if="!notFound"
      :items="toc"
      :active-id="activeId"
      :related-playground="frontmatter.relatedPlayground || ''"
    />
  </div>
</template>

<style scoped>
.docs-body {
  position: relative;
  flex: 1;
  width: 100%;
  min-width: 0;
  display: flex;
  justify-content: center;
  gap: 1.5rem;
}

.fetch-bar {
  position: fixed;
  top: var(--header-height);
  left: 0;
  right: 0;
  height: 2px;
  background: var(--accent);
  z-index: 50;
  animation: fetch-pulse 0.9s ease-in-out infinite alternate;
}

@keyframes fetch-pulse {
  from { opacity: 0.35; }
  to { opacity: 1; }
}

.docs-content {
  width: 100%;
  max-width: var(--content-max-width);
  min-width: 0;
  padding: 2rem 2rem 3.5rem;
  transition: opacity 0.14s ease;
}

.docs-body.is-fetching .docs-content {
  opacity: 0.72;
}

.breadcrumbs {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.78rem;
  color: var(--text-muted);
  margin-bottom: 0.85rem;
}

.sep {
  margin-right: 0.35rem;
  color: var(--text-faint);
}

.doc-header {
  margin-bottom: 1.9rem;
  padding-bottom: 1.4rem;
  border-bottom: 1px solid var(--border-subtle);
}

.doc-meta-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem;
  margin-bottom: 0.85rem;
}

.meta-pill {
  padding: 0.14rem 0.5rem;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 600;
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  color: var(--text-secondary);
}

.meta-pill.module {
  font-family: var(--font-mono);
  background: var(--accent-soft);
  border-color: var(--accent-border);
  color: var(--accent);
}

.meta-pill.java8 {
  background: var(--java-soft);
  border-color: var(--java-border);
  color: var(--java-accent);
}

.meta-read {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  margin-left: 0.25rem;
  font-size: 0.78rem;
  color: var(--text-muted);
}

.doc-title {
  font-size: clamp(1.6rem, 3.2vw, 2.25rem);
  line-height: 1.2;
  margin-bottom: 0.55rem;
  overflow-wrap: break-word;
}

.doc-lead {
  font-family: var(--font-content);
  font-size: 15px;
  font-weight: 400;
  line-height: 1.65;
  color: var(--text-secondary);
}

.doc-loading {
  padding: 3rem 0;
  color: var(--text-muted);
}

.doc-missing {
  padding: 3rem 0;
}

.doc-missing p {
  margin: 0.6rem 0 1.2rem;
  color: var(--text-secondary);
}

.back-link {
  color: var(--accent);
  font-weight: 600;
}

.mobile-toc-bar {
  display: none;
  margin-bottom: 1.25rem;
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  background: var(--bg-surface);
  overflow: hidden;
}

.mobile-toc-toggle {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.6rem 0.9rem;
  border: none;
  background: transparent;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-primary);
}

.mobile-toc-toggle span {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
}

.rotated {
  transform: rotate(180deg);
}

.mobile-toc-list {
  list-style: none;
  margin: 0;
  padding: 0.4rem 0.9rem 0.8rem;
  border-top: 1px solid var(--border-subtle);
}

.mobile-toc-list li a {
  display: block;
  padding: 0.28rem 0;
  font-size: 0.83rem;
  color: var(--text-secondary);
}

.mobile-toc-list li.level-3 a {
  padding-left: 1rem;
  font-size: 0.79rem;
  color: var(--text-muted);
}

@media (max-width: 1279px) {
  .mobile-toc-bar {
    display: block;
  }
}

@media (max-width: 640px) {
  .docs-content {
    padding: 1.35rem 1rem 2.5rem;
  }
}

@media (max-width: 420px) {
  .docs-content {
    padding: 1.15rem 0.85rem 2.25rem;
  }
}
</style>
