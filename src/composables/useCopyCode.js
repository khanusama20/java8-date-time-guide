export async function copyText(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // Fallback below
  }

  try {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(textarea)
    return ok
  } catch {
    return false
  }
}

export function bindCodeCopyButtons(containerEl) {
  if (!containerEl) return
  const buttons = containerEl.querySelectorAll('.copy-btn')
  buttons.forEach((btn) => {
    if (btn.dataset.bound === 'true') return
    btn.dataset.bound = 'true'
    btn.addEventListener('click', async () => {
      const block = btn.closest('.code-block')
      const codeEl = block ? block.querySelector('pre code') : null
      if (!codeEl) return
      const ok = await copyText(codeEl.textContent || '')
      if (ok) {
        btn.textContent = 'Copied!'
        btn.classList.add('copied')
        setTimeout(() => {
          btn.textContent = 'Copy'
          btn.classList.remove('copied')
        }, 1800)
      }
    })
  })
}
