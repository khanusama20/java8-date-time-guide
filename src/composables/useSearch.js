import { ref, computed } from 'vue'
import MiniSearch from 'minisearch'
import searchDocs from 'virtual:search-index'
import { playgroundCards } from '@/config/navigation'

const isSearchOpen = ref(false)
let miniSearchInstance = null

function getSearchEngine() {
  if (miniSearchInstance) return miniSearchInstance

  const docs = [
    ...searchDocs,
    ...playgroundCards.map((p) => ({
      id: p.to,
      route: p.to,
      title: p.title,
      description: p.description,
      module: 'Playground',
      section: 'playgrounds',
      keywords: p.badge + ' interactive tool calculator playground',
      headings: p.title,
      content: p.description
    }))
  ]

  miniSearchInstance = new MiniSearch({
    fields: ['title', 'keywords', 'headings', 'description', 'content', 'module'],
    storeFields: ['route', 'title', 'description', 'module', 'section'],
    searchOptions: {
      boost: { title: 4, keywords: 3, headings: 2.5, module: 2, description: 1.5 },
      prefix: true,
      fuzzy: 0.2
    }
  })

  miniSearchInstance.addAll(docs)
  return miniSearchInstance
}

export function useSearch() {
  const query = ref('')

  const results = computed(() => {
    const trimmed = query.value.trim()
    if (!trimmed) return []
    const engine = getSearchEngine()
    return engine.search(trimmed).slice(0, 14)
  })

  function openSearch() {
    isSearchOpen.value = true
  }

  function closeSearch() {
    isSearchOpen.value = false
    query.value = ''
  }

  function toggleSearch() {
    if (isSearchOpen.value) closeSearch()
    else openSearch()
  }

  return {
    isSearchOpen,
    query,
    results,
    openSearch,
    closeSearch,
    toggleSearch
  }
}
