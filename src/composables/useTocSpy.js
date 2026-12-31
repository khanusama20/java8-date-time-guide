import { ref, onBeforeUnmount, nextTick } from 'vue'

export function useTocSpy() {
  const activeId = ref('')
  let observer = null

  function disconnect() {
    if (observer) {
      observer.disconnect()
      observer = null
    }
  }

  async function observeHeadings(tocItems) {
    disconnect()
    await nextTick()
    if (!tocItems || !tocItems.length || typeof IntersectionObserver === 'undefined') {
      activeId.value = ''
      return
    }

    activeId.value = tocItems[0].id
    const elements = tocItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean)

    if (!elements.length) return

    observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible.length) {
          activeId.value = visible[0].target.id
        }
      },
      {
        rootMargin: '-76px 0px -65% 0px',
        threshold: [0, 1]
      }
    )

    for (const el of elements) {
      observer.observe(el)
    }
  }

  onBeforeUnmount(disconnect)

  return {
    activeId,
    observeHeadings,
    disconnect
  }
}
