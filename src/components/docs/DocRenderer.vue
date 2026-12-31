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

function handleInternalLinks(e) {
  const link = e.target.closest('a')
  if (!link) return
  const href = link.getAttribute('href')
  if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto:')) return
  if (href.startsWith('/') && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
    e.preventDefault()
    router.push(href)
  }
}

async function enhance() {
  await nextTick()
  bindCodeCopyButtons(containerRef.value)
  emit('rendered')
}

watch(() => props.html, enhance)
onMounted(enhance)
</script>

<template>
  <article ref="containerRef" class="doc-prose" @click="handleInternalLinks" v-html="html" />
</template>
