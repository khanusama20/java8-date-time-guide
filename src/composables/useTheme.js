import { ref, onMounted } from 'vue'

const STORAGE_KEY = 'j8dt-theme'
const theme = ref('light')
let initialized = false

function applyTheme(value) {
  theme.value = value
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', value)
  }
  try {
    localStorage.setItem(STORAGE_KEY, value)
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export function useTheme() {
  if (!initialized && typeof document !== 'undefined') {
    const attr = document.documentElement.getAttribute('data-theme')
    if (attr === 'dark' || attr === 'light') {
      theme.value = attr
    }
    initialized = true
  }

  onMounted(() => {
    if (typeof document !== 'undefined') {
      const attr = document.documentElement.getAttribute('data-theme')
      if (attr === 'dark' || attr === 'light') {
        theme.value = attr
      }
    }
  })

  function toggleTheme() {
    applyTheme(theme.value === 'dark' ? 'light' : 'dark')
  }

  return {
    theme,
    toggleTheme,
    setTheme: applyTheme
  }
}
