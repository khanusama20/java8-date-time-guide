import fs from 'node:fs'
import path from 'node:path'
import MarkdownIt from 'markdown-it'
import anchor from 'markdown-it-anchor'
import container from 'markdown-it-container'
import matter from 'gray-matter'
import { createHighlighter } from 'shiki'

const VIRTUAL_SEARCH_ID = 'virtual:search-index'
const RESOLVED_SEARCH_ID = '\0' + VIRTUAL_SEARCH_ID

function slugify(str) {
  return String(str)
    .toLowerCase()
    .trim()
    .replace(/<[^>]+>/g, '')
    .replace(/[`'"()[\]{}:;,.!?/\\@#$%^&*+=~|<>]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function walkMarkdownFiles(dir, baseDir = dir) {
  const results = []
  if (!fs.existsSync(dir)) return results
  const entries = fs.readdirSync(dir, { withFileTypes: true })
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      results.push(...walkMarkdownFiles(fullPath, baseDir))
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      const rel = path.relative(baseDir, fullPath).replace(/\\/g, '/')
      results.push({ fullPath, rel })
    }
  }
  return results
}

function relToRoute(rel) {
  const withoutExt = rel.replace(/\.md$/, '')
  if (withoutExt === 'use-cases/overview') return '/use-cases'
  return '/' + withoutExt
}

function stripMarkdown(md) {
  return md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/:::[^\n]*/g, ' ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[#>*_~|-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function parseFenceInfo(info) {
  const trimmed = (info || '').trim()
  if (!trimmed) return { lang: 'text', title: '' }

  // Support ```java [Example.java]
  const bracketMatch = trimmed.match(/^([a-zA-Z0-9_+-]+)\s*\[([^\]]+)\]/)
  if (bracketMatch) {
    return { lang: bracketMatch[1].toLowerCase(), title: bracketMatch[2].trim() }
  }

  // Support ```java title="Example.java"
  const titleMatch = trimmed.match(/^([a-zA-Z0-9_+-]+)\s+title="([^"]+)"/)
  if (titleMatch) {
    return { lang: titleMatch[1].toLowerCase(), title: titleMatch[2].trim() }
  }

  const parts = trimmed.split(/\s+/)
  return { lang: parts[0].toLowerCase(), title: '' }
}

function registerCalloutContainer(md, name, defaultTitle, className) {
  md.use(container, name, {
    validate(params) {
      return params.trim().match(new RegExp(`^${name}(\\s+.*)?$`))
    },
    render(tokens, idx) {
      const token = tokens[idx]
      if (token.nesting === 1) {
        const info = token.info.trim().slice(name.length).trim()
        const title = info || defaultTitle
        if (name === 'interview') {
          return `<details class="custom-block ${className}"><summary class="custom-block-title">${md.utils.escapeHtml(title)}</summary><div class="custom-block-body">\n`
        }
        return `<div class="custom-block ${className}"><div class="custom-block-title">${md.utils.escapeHtml(title)}</div><div class="custom-block-body">\n`
      } else {
        if (name === 'interview') {
          return `</div></details>\n`
        }
        return `</div></div>\n`
      }
    }
  })
}

async function createMarkdownProcessor() {
  const highlighter = await createHighlighter({
    themes: ['github-light', 'github-dark'],
    langs: ['java', 'bash', 'shell', 'xml', 'json', 'text', 'javascript']
  })

  const md = new MarkdownIt({
    html: true,
    linkify: true,
    typographer: false
  })

  md.use(anchor, {
    slugify,
    permalink: anchor.permalink.linkInsideHeader({
      symbol: '#',
      placement: 'after',
      ariaHidden: true,
      class: 'header-anchor'
    }),
    level: [2, 3]
  })

  // Custom containers
  registerCalloutContainer(md, 'tip', 'Best Practice', 'tip')
  registerCalloutContainer(md, 'warning', 'Watch Out', 'warning')
  registerCalloutContainer(md, 'info', 'Note', 'info')
  registerCalloutContainer(md, 'mistake', 'Common Mistake', 'mistake')
  registerCalloutContainer(md, 'output', 'Expected Output', 'output')
  registerCalloutContainer(md, 'interview', 'Interview Question', 'interview')

  // Playground CTA container: ::: playground /playgrounds/slug | Title
  md.use(container, 'playground', {
    validate(params) {
      return params.trim().startsWith('playground')
    },
    render(tokens, idx) {
      const token = tokens[idx]
      if (token.nesting === 1) {
        const rest = token.info.trim().slice('playground'.length).trim()
        const [href = '/playgrounds', label = 'Try Interactive Playground'] = rest.split('|').map((s) => s.trim())
        return `<div class="custom-block playground-callout"><div class="playground-callout-content">`
          + `<div class="playground-callout-label">Interactive Tool</div>`
          + `<div class="playground-callout-text">`
          + `<div class="playground-callout-title">${escapeHtml(label)}</div>`
          + `<div class="playground-callout-desc">`
      } else {
        // Recover href from matching opening token
        let openIdx = idx - 1
        let depth = 1
        while (openIdx >= 0 && depth > 0) {
          if (tokens[openIdx].type === 'container_playground_close') depth++
          if (tokens[openIdx].type === 'container_playground_open') depth--
          if (depth === 0) break
          openIdx--
        }
        const rest = openIdx >= 0 ? tokens[openIdx].info.trim().slice('playground'.length).trim() : ''
        const [href = '/playgrounds'] = rest.split('|').map((s) => s.trim())
        return `</div></div></div>`
          + `<a class="playground-callout-btn" href="${escapeHtml(href)}">Open Tool →</a>`
          + `</div>\n`
      }
    }
  })

  // Wrap tables for horizontal mobile scrolling
  const defaultTableOpen = md.renderer.rules.table_open || ((tokens, idx, options, env, self) => self.renderToken(tokens, idx, options))
  const defaultTableClose = md.renderer.rules.table_close || ((tokens, idx, options, env, self) => self.renderToken(tokens, idx, options))
  md.renderer.rules.table_open = (tokens, idx, options, env, self) => `<div class="table-wrap">${defaultTableOpen(tokens, idx, options, env, self)}`
  md.renderer.rules.table_close = (tokens, idx, options, env, self) => `${defaultTableClose(tokens, idx, options, env, self)}</div>`

  // Shiki-powered fence renderer with copy button and title bar
  md.renderer.rules.fence = (tokens, idx) => {
    const token = tokens[idx]
    const rawCode = token.content.replace(/\n$/, '')
    const { lang, title } = parseFenceInfo(token.info)
    const supported = ['java', 'bash', 'shell', 'xml', 'json', 'javascript'].includes(lang) ? lang : 'text'

    let highlightedHtml
    if (supported === 'text') {
      highlightedHtml = `<pre class="shiki"><code>${escapeHtml(rawCode)}</code></pre>`
    } else {
      highlightedHtml = highlighter.codeToHtml(rawCode, {
        lang: supported,
        themes: {
          light: 'github-light',
          dark: 'github-dark'
        },
        defaultColor: false
      })
    }

    const displayLabel = title || (lang === 'java' ? 'Java 8' : lang.toUpperCase())
    const javaBadge = lang === 'java' && title ? `<span class="code-lang-pill">Java 8</span>` : ''

    return `<div class="code-block" data-lang="${escapeHtml(lang)}">`
      + `<div class="code-block-header">`
      + `<span class="code-block-title">${escapeHtml(displayLabel)}</span>`
      + `<div class="code-block-actions">${javaBadge}`
      + `<button class="copy-btn" type="button" aria-label="Copy code">Copy</button>`
      + `</div></div>`
      + `<div class="code-block-body">${highlightedHtml}</div>`
      + `</div>\n`
  }

  // Extract headings into env.toc
  function compile(rawSource) {
    const { data: frontmatter, content } = matter(rawSource)
    const env = {}
    const tokens = md.parse(content, env)
    const toc = []

    for (let i = 0; i < tokens.length; i++) {
      const tok = tokens[i]
      if (tok.type === 'heading_open' && (tok.tag === 'h2' || tok.tag === 'h3')) {
        const level = Number(tok.tag.slice(1))
        const inline = tokens[i + 1]
        const text = inline ? inline.children.filter((c) => c.type === 'text' || c.type === 'code_inline').map((c) => c.content).join('') : ''
        const id = tok.attrGet('id') || slugify(text)
        if (text) {
          toc.push({ id, text, level })
        }
      }
    }

    const html = md.render(content, env)
    return {
      frontmatter: frontmatter || {},
      toc,
      html,
      plainText: stripMarkdown(content)
    }
  }

  return { compile }
}

export default function docsPlugin({ contentDir }) {
  let processorPromise = null

  function getProcessor() {
    if (!processorPromise) {
      processorPromise = createMarkdownProcessor()
    }
    return processorPromise
  }

  async function buildSearchIndex() {
    const processor = await getProcessor()
    const files = walkMarkdownFiles(contentDir)
    const entries = []

    for (const { fullPath, rel } of files) {
      const raw = fs.readFileSync(fullPath, 'utf-8')
      const { frontmatter, toc, plainText } = processor.compile(raw)
      const route = relToRoute(rel)
      entries.push({
        id: route,
        route,
        title: frontmatter.title || path.basename(rel, '.md'),
        description: frontmatter.description || '',
        module: frontmatter.module || frontmatter.section || 'Docs',
        section: frontmatter.section || 'docs',
        keywords: Array.isArray(frontmatter.keywords) ? frontmatter.keywords.join(' ') : '',
        headings: toc.map((h) => h.text).join(' '),
        content: plainText.slice(0, 4000)
      })
    }

    return entries
  }

  return {
    name: 'vite-plugin-java8-docs',

    resolveId(id) {
      if (id === VIRTUAL_SEARCH_ID) {
        return RESOLVED_SEARCH_ID
      }
      return null
    },

    async load(id) {
      if (id === RESOLVED_SEARCH_ID) {
        const index = await buildSearchIndex()
        return `export default ${JSON.stringify(index)};`
      }
      return null
    },

    async transform(code, id) {
      if (!id.endsWith('.md')) return null
      const normalized = id.replace(/\\/g, '/')
      const contentNormalized = contentDir.replace(/\\/g, '/')
      if (!normalized.startsWith(contentNormalized)) return null

      const processor = await getProcessor()
      const { frontmatter, toc, html } = processor.compile(code)
      return {
        code: `export const frontmatter = ${JSON.stringify(frontmatter)};\n`
          + `export const toc = ${JSON.stringify(toc)};\n`
          + `export const html = ${JSON.stringify(html)};\n`
          + `export default { frontmatter, toc, html };\n`,
        map: null
      }
    },

    handleHotUpdate({ file, server }) {
      if (file.endsWith('.md')) {
        const mod = server.moduleGraph.getModuleById(RESOLVED_SEARCH_ID)
        if (mod) {
          server.moduleGraph.invalidateModule(mod)
        }
      }
    }
  }
}
