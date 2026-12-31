import { ref } from 'vue'

const isMobileMenuOpen = ref(false)
const collapsedGroups = ref({})

export function useSidebar() {
  function openMobileMenu() {
    isMobileMenuOpen.value = true
  }

  function closeMobileMenu() {
    isMobileMenuOpen.value = false
  }

  function toggleMobileMenu() {
    isMobileMenuOpen.value = !isMobileMenuOpen.value
  }

  function isGroupExpanded(id) {
    return collapsedGroups.value[id] !== true
  }

  function toggleGroup(id) {
    collapsedGroups.value = {
      ...collapsedGroups.value,
      [id]: !collapsedGroups.value[id]
    }
  }

  function ensureGroupExpanded(id) {
    if (collapsedGroups.value[id]) {
      collapsedGroups.value = {
        ...collapsedGroups.value,
        [id]: false
      }
    }
  }

  return {
    isMobileMenuOpen,
    openMobileMenu,
    closeMobileMenu,
    toggleMobileMenu,
    isGroupExpanded,
    toggleGroup,
    ensureGroupExpanded
  }
}
