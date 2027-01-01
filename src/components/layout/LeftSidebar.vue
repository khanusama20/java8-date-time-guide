<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { ChevronRight, Filter } from 'lucide-vue-next'
import { sidebarGroups } from '@/config/navigation'
import { normalizePath } from '@/router'
import { useSidebar } from '@/composables/useSidebar'

const route = useRoute()
const { isMobileMenuOpen, closeMobileMenu, isGroupExpanded, toggleGroup, ensureGroupExpanded } = useSidebar()
const filterText = ref('')

const currentPath = computed(() => normalizePath(route.path))

const filteredGroups = computed(() => {
  const q = filterText.value.trim().toLowerCase()
  if (!q) return sidebarGroups
  return sidebarGroups
    .map((group) => {
      const groupMatch = group.title.toLowerCase().includes(q) || (group.badge && group.badge.toLowerCase().includes(q))
      const items = groupMatch
        ? group.items
        : group.items.filter((item) => item.title.toLowerCase().includes(q))
      if (!items.length) return null
      return { ...group, items }
    })
    .filter(Boolean)
})

watch(
  currentPath,
  (newPath) => {
    const owner = sidebarGroups.find((g) => g.items.some((i) => i.to === newPath))
    if (owner) ensureGroupExpanded(owner.id)
    closeMobileMenu()
  },
  { immediate: true }
)
</script>

<template>
  <Teleport to="body">
    <div v-if="isMobileMenuOpen" class="sidebar-backdrop" @click="closeMobileMenu" />
  </Teleport>

  <aside class="left-sidebar" :class="{ open: isMobileMenuOpen }" aria-label="Documentation sidebar">
    <div class="sidebar-filter-wrap">
      <Filter :size="14" class="filter-icon" />
      <input
        v-model="filterText"
        type="search"
        class="sidebar-filter"
        placeholder="Filter topics..."
        aria-label="Filter sidebar topics"
      />
    </div>

    <nav class="sidebar-nav">
      <div v-for="group in filteredGroups" :key="group.id" class="sidebar-group">
        <button
          class="group-header"
          type="button"
          :aria-expanded="filterText.trim() ? true : isGroupExpanded(group.id)"
          @click="toggleGroup(group.id)"
        >
          <span class="group-title-wrap">
            <span class="group-title">{{ group.title }}</span>
            <span v-if="group.badge" class="group-badge">{{ group.badge }}</span>
          </span>
          <ChevronRight
            :size="15"
            class="chevron"
            :class="{ expanded: filterText.trim() || isGroupExpanded(group.id) }"
          />
        </button>

        <ul v-show="filterText.trim() || isGroupExpanded(group.id)" class="group-items">
          <li v-for="item in group.items" :key="item.to">
            <RouterLink
              :to="item.to"
              class="sidebar-link"
              :class="{ active: currentPath === item.to }"
              @click="closeMobileMenu"
            >
              {{ item.title }}
            </RouterLink>
          </li>
        </ul>
      </div>
      <p v-if="!filteredGroups.length" class="no-filter-results">
        No topics match "{{ filterText }}".
      </p>
    </nav>
  </aside>
</template>

<style scoped>
.left-sidebar {
  position: sticky;
  top: var(--header-height);
  height: calc(100vh - var(--header-height));
  width: var(--sidebar-width);
  flex-shrink: 0;
  overflow-y: auto;
  padding: 1.1rem 0.9rem 2rem;
  border-right: 1px solid var(--border-subtle);
  background: var(--bg-page);
}

.sidebar-filter-wrap {
  position: relative;
  margin-bottom: 0.95rem;
}

.filter-icon {
  position: absolute;
  left: 0.65rem;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-faint);
  pointer-events: none;
}

.sidebar-filter {
  width: 100%;
  padding: 0.42rem 0.65rem 0.42rem 2rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  font-size: 0.84rem;
  color: var(--text-primary);
}

.sidebar-filter:focus {
  border-color: var(--accent);
  outline: none;
}

.sidebar-group {
  margin-bottom: 0.5rem;
}

.group-header {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.42rem 0.5rem;
  border: none;
  border-radius: var(--radius-sm);
  background: transparent;
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--text-primary);
  text-align: left;
  transition: background-color 0.12s ease;
}

.group-header:hover {
  background: var(--bg-hover);
}

.group-title-wrap {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  min-width: 0;
}

.group-badge {
  padding: 0.08rem 0.35rem;
  border-radius: 4px;
  font-family: var(--font-mono);
  font-size: 0.64rem;
  font-weight: 600;
  color: var(--text-muted);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
}

.chevron {
  flex-shrink: 0;
  color: var(--text-faint);
  transition: transform 0.16s ease;
}

.chevron.expanded {
  transform: rotate(90deg);
}

.group-items {
  list-style: none;
  margin: 0.15rem 0 0.45rem 0.55rem;
  padding: 0 0 0 0.55rem;
  border-left: 1px solid var(--border-subtle);
}

.sidebar-link {
  display: block;
  padding: 0.32rem 0.55rem;
  margin: 0.1rem 0;
  border-radius: var(--radius-sm);
  font-size: 0.845rem;
  font-weight: 500;
  line-height: 1.4;
  color: var(--text-secondary);
  transition: color 0.12s ease, background-color 0.12s ease;
}

.sidebar-link:hover {
  color: var(--text-primary);
  background: var(--bg-hover);
}

.sidebar-link.active {
  color: var(--accent);
  background: var(--accent-soft);
  font-weight: 600;
}

.no-filter-results {
  padding: 0.75rem 0.5rem;
  font-size: 0.84rem;
  color: var(--text-muted);
}

.sidebar-backdrop {
  display: none;
}

@media (max-width: 1023px) {
  .sidebar-backdrop {
    display: block;
    position: fixed;
    inset: var(--header-height) 0 0 0;
    background: rgba(15, 23, 42, 0.45);
    z-index: 44;
  }

  .left-sidebar {
    position: fixed;
    top: var(--header-height);
    left: 0;
    width: min(var(--sidebar-width), 88vw);
    height: calc(100vh - var(--header-height));
    height: calc(100dvh - var(--header-height));
    z-index: 45;
    transform: translateX(-100%);
    transition: transform 0.2s ease;
    box-shadow: var(--shadow-lg);
  }

  .left-sidebar.open {
    transform: translateX(0);
  }
}

@media (max-width: 640px) {
  .sidebar-filter {
    font-size: 16px;
    padding-top: 0.48rem;
    padding-bottom: 0.48rem;
  }
  .sidebar-link {
    padding: 0.44rem 0.6rem;
    font-size: 0.9rem;
  }
}
</style>
