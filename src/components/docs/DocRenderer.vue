<script setup>
import { ref, watch, nextTick, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { bindCodeCopyButtons } from '@/composables/useCopyCode'

const props = defineProps({
  html: {
    type: String,
    required: true
  }
})

const emit = defineEmits(['rendered'])
const router = useRouter()
const containerRef = ref(null)

const baseUrl = import.meta.env.BASE_URL || '/'
const basePrefix = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl

function rewriteInternalLinks(el) {
  if (!el || !basePrefix) return
  el.querySelectorAll('a[href^="/"]').forEach((link) => {
    const href = link.getAttribute('href')
    if (!href || href.startsWith('//') || href.startsWith(`${basePrefix}/`)) return
    link.setAttribute('href', `${basePrefix}${href}`)
  })
}

function handleInternalLinks(e) {
  const link = e.target.closest('a')
  if (!link) return
  const href = link.getAttribute('href')
  if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('//')) return
  if (href.startsWith('/') && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
    e.preventDefault()
    const target = basePrefix && href.startsWith(`${basePrefix}/`) ? href.slice(basePrefix.length) : href
    router.push(target)
  }
}

async function enhance() {
  await nextTick()
  rewriteInternalLinks(containerRef.value)
  bindCodeCopyButtons(containerRef.value)
  emit('rendered')
}

watch(() => props.html, enhance)
onMounted(enhance)
</script>

<template>
  <article ref="containerRef" class="doc-prose" @click="handleInternalLinks" v-html="html" />
</template>
