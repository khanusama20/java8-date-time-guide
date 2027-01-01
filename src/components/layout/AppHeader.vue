<script setup>
import { computed, watch } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { Menu, Search, Sun, Moon, X } from 'lucide-vue-next'
import { headerNav, moduleCards } from '@/config/navigation'
import { siteConfig } from '@/config/siteConfig'
import { normalizePath } from '@/router'
import { useTheme } from '@/composables/useTheme'
import { useSearch } from '@/composables/useSearch'
import { useSidebar } from '@/composables/useSidebar'

const route = useRoute()
const { theme, toggleTheme } = useTheme()
const { openSearch } = useSearch()
const { isMobileMenuOpen, toggleMobileMenu, closeMobileMenu } = useSidebar()

const hasSidebar = computed(() => Boolean(route.meta?.hasSidebar))
const showFallbackMobileNav = computed(() => !hasSidebar.value && isMobileMenuOpen.value)

function isActive(item) {
  return normalizePath(route.path).startsWith(item.match)
}

watch(
  () => normalizePath(route.path),
  () => {
    closeMobileMenu()
  }
)
</script>

<template>
  <header class="app-header">
    <div class="header-inner">
      <div class="header-left">
        <button
          class="icon-btn mobile-menu-btn"
          type="button"
          :aria-expanded="isMobileMenuOpen"
          aria-label="Toggle navigation menu"
          @click="toggleMobileMenu"
        >
          <X v-if="isMobileMenuOpen" :size="20" />
          <Menu v-else :size="20" />
        </button>

        <RouterLink to="/" class="brand">
          <span class="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" width="26" height="26" fill="none">
              <rect x="1.5" y="1.5" width="29" height="29" rx="8" fill="#0f766e" />
              <rect x="6.5" y="9.5" width="19" height="15.5" rx="3" stroke="#ffffff" stroke-width="2" />
              <path d="M10.5 6.8v4M21.5 6.8v4M6.5 14h19" stroke="#ffffff" stroke-width="2" stroke-linecap="round" />
              <circle cx="19" cy="19.5" r="4" fill="#fb923c" />
              <path d="M19 17.6v1.9l1.3 0.9" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </span>
          <span class="brand-title">{{ siteConfig.title }}</span>
          <span class="brand-badge">{{ siteConfig.versionBadge }}</span>
        </RouterLink>
      </div>

      <button class="search-trigger" type="button" aria-label="Search documentation" @click="openSearch">
        <Search :size="15" />
        <span class="search-trigger-text">Search docs...</span>
        <kbd class="search-kbd">Ctrl K</kbd>
      </button>

      <div class="header-right">
        <nav class="header-nav" aria-label="Primary">
          <RouterLink
            v-for="item in headerNav"
            :key="item.to"
            :to="item.to"
            class="nav-link"
            :class="{ active: isActive(item) }"
          >
            {{ item.label }}
          </RouterLink>
        </nav>

        <div class="header-utils">
          <button
            class="icon-btn mobile-search-btn"
            type="button"
            aria-label="Search documentation"
            @click="openSearch"
          >
            <Search :size="18" />
          </button>

          <button
            class="icon-btn theme-btn"
            type="button"
            :aria-label="theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'"
            :title="theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
            @click="toggleTheme"
          >
            <Sun v-if="theme === 'dark'" :size="18" />
            <Moon v-else :size="18" />
          </button>
        </div>
      </div>
    </div>

    <!-- Fallback mobile navigation drawer on pages without LeftSidebar (Home & 404) -->
    <Teleport to="body">
      <div v-if="showFallbackMobileNav" class="mobile-nav-backdrop" @click="closeMobileMenu" />
      <nav
        v-if="showFallbackMobileNav"
        class="mobile-nav-drawer"
        aria-label="Mobile navigation"
      >
        <div class="mobile-nav-section">
          <div class="mobile-nav-heading">Navigate</div>
          <RouterLink
            v-for="item in headerNav"
            :key="item.to"
            :to="item.to"
            class="mobile-nav-link"
            :class="{ active: isActive(item) }"
            @click="closeMobileMenu"
          >
            {{ item.label }}
          </RouterLink>
        </div>

        <div class="mobile-nav-section">
          <div class="mobile-nav-heading">The 7 Modules</div>
          <RouterLink
            v-for="mod in moduleCards"
            :key="mod.id"
            :to="mod.to"
            class="mobile-nav-link mod-link"
            @click="closeMobileMenu"
          >
            <span>{{ mod.name }}</span>
            <span class="mod-tag">{{ mod.tag }}</span>
          </RouterLink>
        </div>
      </nav>
    </Teleport>
  </header>
</template>

<style scoped>
.app-header {
  position: sticky;
  top: 0;
  z-index: 40;
  height: var(--header-height);
  background: var(--bg-header);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border-subtle);
}

.header-inner {
  max-width: var(--container-max-width);
  height: 100%;
  margin: 0 auto;
  padding: 0 1.25rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  min-width: 0;
  flex: 1 1 auto;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-width: 0;
  font-weight: 700;
  font-size: 0.98rem;
  letter-spacing: -0.02em;
  color: var(--text-primary);
}

.brand-mark {
  display: inline-flex;
  flex-shrink: 0;
}

.brand-title {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.brand-badge {
  flex-shrink: 0;
  padding: 0.12rem 0.45rem;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--java-accent);
  background: var(--java-soft);
  border: 1px solid var(--java-border);
}

.search-trigger {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  width: 240px;
  padding: 0.42rem 0.7rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  color: var(--text-muted);
  font-size: 0.85rem;
  transition: border-color 0.15s ease, color 0.15s ease;
}

.search-trigger:hover {
  border-color: var(--accent);
  color: var(--text-primary);
}

.search-trigger-text {
  flex: 1;
  text-align: left;
}

.search-kbd {
  padding: 0.1rem 0.35rem;
  border-radius: 4px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-elevated);
  font-size: 0.68rem;
  font-weight: 600;
  color: var(--text-muted);
}

.header-right {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.header-nav {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.nav-link {
  padding: 0.38rem 0.65rem;
  border-radius: var(--radius-sm);
  font-size: 0.88rem;
  font-weight: 500;
  color: var(--text-secondary);
  transition: color 0.15s ease, background-color 0.15s ease;
}

.nav-link:hover {
  color: var(--text-primary);
  background: var(--bg-hover);
}

.nav-link.active {
  color: var(--accent);
  font-weight: 600;
}

.header-utils {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  padding-left: 0.65rem;
  border-left: 1px solid var(--border-subtle);
}

.icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: var(--radius-sm);
  border: 1px solid transparent;
  background: transparent;
  color: var(--text-secondary);
  transition: color 0.15s ease, background-color 0.15s ease;
}

.icon-btn:hover {
  background: var(--bg-hover);
  color: var(--text-primary);
}

.mobile-menu-btn,
.mobile-search-btn {
  display: none;
}

.mobile-nav-backdrop,
.mobile-nav-drawer {
  display: none;
}

@media (max-width: 1120px) {
  .search-trigger {
    width: 185px;
  }
  .nav-link {
    padding: 0.35rem 0.5rem;
    font-size: 0.84rem;
  }
}

@media (max-width: 1023px) {
  .header-nav,
  .search-trigger {
    display: none;
  }
  .mobile-menu-btn,
  .mobile-search-btn {
    display: inline-flex;
    width: 38px;
    height: 38px;
  }
  .header-utils {
    padding-left: 0;
    border-left: none;
    flex-shrink: 0;
  }
  .theme-btn {
    width: 38px;
    height: 38px;
  }
  .mobile-nav-backdrop {
    display: block;
    position: fixed;
    inset: var(--header-height) 0 0 0;
    background: rgba(15, 23, 42, 0.45);
    z-index: 44;
  }
  .mobile-nav-drawer {
    display: block;
    position: fixed;
    top: var(--header-height);
    left: 0;
    height: calc(100vh - var(--header-height));
    height: calc(100dvh - var(--header-height));
    width: min(300px, 88vw);
    z-index: 45;
    overflow-y: auto;
    padding: 1rem 0.9rem 2rem;
    background: var(--bg-page);
    border-right: 1px solid var(--border-subtle);
    box-shadow: var(--shadow-lg);
  }
  .mobile-nav-section + .mobile-nav-section {
    margin-top: 1.25rem;
    padding-top: 1rem;
    border-top: 1px solid var(--border-subtle);
  }
  .mobile-nav-heading {
    font-size: 0.72rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--text-muted);
    padding: 0 0.55rem 0.45rem;
  }
  .mobile-nav-link {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
    padding: 0.56rem 0.6rem;
    border-radius: var(--radius-sm);
    font-size: 0.92rem;
    font-weight: 500;
    color: var(--text-secondary);
    transition: color 0.12s ease, background-color 0.12s ease;
  }
  .mobile-nav-link:hover {
    background: var(--bg-hover);
    color: var(--text-primary);
  }
  .mobile-nav-link.active {
    background: var(--accent-soft);
    color: var(--accent);
    font-weight: 600;
  }
  .mod-tag {
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 0.65rem;
    padding: 0.08rem 0.36rem;
    border-radius: 4px;
    background: var(--bg-surface);
    border: 1px solid var(--border-subtle);
    color: var(--text-muted);
  }
}

@media (max-width: 520px) {
  .header-inner {
    padding: 0 0.75rem;
    gap: 0.5rem;
  }
  .brand-title {
    font-size: 0.9rem;
  }
  .brand-badge {
    display: none;
  }
}
</style>
