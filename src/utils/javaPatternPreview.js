// Simulates common Java 8 DateTimeFormatter pattern tokens in browser JavaScript.
// Clearly reports unsupported tokens rather than guessing silently.

import { pad, getDayOfWeekIndex } from './dateEngine.js'

const TOKEN_DESCRIPTIONS = {
  y: 'Calendar year',
  u: 'Proleptic year (STRICT-safe)',
  Y: 'Week-based year (watch Dec/Jan boundary!)',
  M: 'Month of year',
  L: 'Month (standalone)',
  d: 'Day of month',
  D: 'Day of year',
  E: 'Day of week',
  H: 'Hour 0–23 (24-hour)',
  h: 'Hour 1–12 (12-hour)',
  k: 'Clock hour 1–24',
  K: 'Hour 0–11',
  a: 'AM/PM marker',
  m: 'Minute of hour',
  s: 'Second of minute',
  S: 'Fraction of second'
}

const SUPPORTED_LETTERS = new Set(Object.keys(TOKEN_DESCRIPTIONS))

function dayOfYear(ldt) {
  const start = Date.UTC(ldt.year, 0, 1)
  const cur = Date.UTC(ldt.year, ldt.month - 1, ldt.day)
  return Math.round((cur - start) / 86400000) + 1
}

function isoWeekYear(ldt) {
  const d = new Date(Date.UTC(ldt.year, ldt.month - 1, ldt.day))
  const dayNum = d.getUTCDay() || 7
  d.setUTCDate(d.getUTCDate() + 4 - dayNum)
  return d.getUTCFullYear()
}

function getMonthName(month, style, locale) {
  const d = new Date(Date.UTC(2025, month - 1, 15))
  return new Intl.DateTimeFormat(locale, { month: style, timeZone: 'UTC' }).format(d)
}

function getWeekdayName(ldt, style, locale) {
  const d = new Date(Date.UTC(ldt.year, ldt.month - 1, ldt.day))
  return new Intl.DateTimeFormat(locale, { weekday: style, timeZone: 'UTC' }).format(d)
}

function getAmPm(hour, locale) {
  const d = new Date(Date.UTC(2025, 0, 1, hour, 0, 0))
  const parts = new Intl.DateTimeFormat(locale, { hour: 'numeric', hour12: true, timeZone: 'UTC' }).formatToParts(d)
  const dp = parts.find((p) => p.type === 'dayPeriod')
  return dp ? dp.value : hour < 12 ? 'AM' : 'PM'
}

export function previewJavaPattern(ldt, pattern, locale = 'en-US') {
  if (!pattern) return { output: '', tokens: [], warnings: [] }

  let output = ''
  const tokens = []
  const warnings = []
  let i = 0

  while (i < pattern.length) {
    const ch = pattern[i]

    // Quoted literal
    if (ch === "'") {
      if (pattern[i + 1] === "'") {
        output += "'"
        i += 2
        continue
      }
      let literal = ''
      i++
      while (i < pattern.length) {
        if (pattern[i] === "'") {
          if (pattern[i + 1] === "'") {
            literal += "'"
            i += 2
          } else {
            i++
            break
          }
        } else {
          literal += pattern[i]
          i++
        }
      }
      output += literal
      continue
    }

    // Pattern letter run
    if (/[A-Za-z]/.test(ch)) {
      let j = i
      while (j < pattern.length && pattern[j] === ch) j++
      const run = pattern.slice(i, j)
      const len = run.length
      i = j

      if (!SUPPORTED_LETTERS.has(ch)) {
        output += `[${run}]`
        warnings.push(`Token "${run}" requires timezone/offset or advanced Java 8 context and is shown literally in this local preview.`)
        tokens.push({ token: run, value: `[${run}]`, meaning: 'Not simulated locally (use ZonedDateTime in Java 8)' })
        continue
      }

      if (ch === 'Y') {
        warnings.push('Heads up: uppercase "Y" is week-based year, not calendar year! Use "yyyy" for normal dates.')
      }

      let val = ''
      switch (ch) {
        case 'y':
        case 'u':
          val = len === 2 ? pad(ldt.year % 100, 2) : pad(ldt.year, len)
          break
        case 'Y': {
          const wy = isoWeekYear(ldt)
          val = len === 2 ? pad(wy % 100, 2) : pad(wy, len)
          break
        }
        case 'M':
        case 'L':
          if (len === 1) val = String(ldt.month)
          else if (len === 2) val = pad(ldt.month, 2)
          else if (len === 3) val = getMonthName(ldt.month, 'short', locale)
          else if (len === 4) val = getMonthName(ldt.month, 'long', locale)
          else val = getMonthName(ldt.month, 'narrow', locale)
          break
        case 'd':
          val = len === 1 ? String(ldt.day) : pad(ldt.day, len)
          break
        case 'D':
          val = pad(dayOfYear(ldt), len)
          break
        case 'E':
          if (len <= 3) val = getWeekdayName(ldt, 'short', locale)
          else if (len === 4) val = getWeekdayName(ldt, 'long', locale)
          else val = getWeekdayName(ldt, 'narrow', locale)
          break
        case 'H':
          val = len === 1 ? String(ldt.hour) : pad(ldt.hour, len)
          break
        case 'h': {
          const h12 = ldt.hour % 12 || 12
          val = len === 1 ? String(h12) : pad(h12, len)
          break
        }
        case 'k': {
          const hk = ldt.hour === 0 ? 24 : ldt.hour
          val = len === 1 ? String(hk) : pad(hk, len)
          break
        }
        case 'K': {
          const hK = ldt.hour % 12
          val = len === 1 ? String(hK) : pad(hK, len)
          break
        }
        case 'a':
          val = getAmPm(ldt.hour, locale)
          break
        case 'm':
          val = len === 1 ? String(ldt.minute) : pad(ldt.minute, len)
          break
        case 's':
          val = len === 1 ? String(ldt.second || 0) : pad(ldt.second || 0, len)
          break
        case 'S':
          val = '0'.repeat(len)
          break
        default:
          val = run
      }

      output += val
      tokens.push({
        token: run,
        value: val,
        meaning: TOKEN_DESCRIPTIONS[ch] || ''
      })
      continue
    }

    output += ch
    i++
  }

  return { output, tokens, warnings, weekdayIndex: getDayOfWeekIndex(ldt) }
}
