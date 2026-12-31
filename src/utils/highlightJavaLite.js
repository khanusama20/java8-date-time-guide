// Tiny, safe runtime highlighter for dynamically generated Java 8 snippets in playgrounds.
// Escapes HTML first so user input can never inject markup.

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

const JAVA_KEYWORDS = new Set([
  'import', 'public', 'private', 'static', 'final', 'class', 'void',
  'return', 'if', 'else', 'while', 'for', 'new', 'boolean', 'long', 'int',
  'true', 'false', 'null'
])

const JAVA_TYPES = new Set([
  'LocalDate', 'LocalTime', 'LocalDateTime', 'DateTimeFormatter',
  'Period', 'Duration', 'ZoneId', 'ZonedDateTime', 'DayOfWeek',
  'TemporalAdjusters', 'ChronoUnit', 'Locale', 'String', 'System', 'Month'
])

const TOKEN_REGEX = /(\/\/[^\n]*|"(?:\\.|[^"\\])*"|\b\d+\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g

export function highlightJavaLite(code) {
  if (!code) return ''
  let out = ''
  let lastIdx = 0
  let match

  TOKEN_REGEX.lastIndex = 0
  while ((match = TOKEN_REGEX.exec(code)) !== null) {
    out += escapeHtml(code.slice(lastIdx, match.index))
    const tok = match[0]
    if (tok.startsWith('//')) {
      out += `<span class="jl-com">${escapeHtml(tok)}</span>`
    } else if (tok.startsWith('"')) {
      out += `<span class="jl-str">${escapeHtml(tok)}</span>`
    } else if (/^\d+$/.test(tok)) {
      out += `<span class="jl-num">${escapeHtml(tok)}</span>`
    } else if (JAVA_KEYWORDS.has(tok)) {
      out += `<span class="jl-kw">${escapeHtml(tok)}</span>`
    } else if (JAVA_TYPES.has(tok)) {
      out += `<span class="jl-type">${escapeHtml(tok)}</span>`
    } else {
      out += escapeHtml(tok)
    }
    lastIdx = TOKEN_REGEX.lastIndex
  }
  out += escapeHtml(code.slice(lastIdx))
  return out
}
