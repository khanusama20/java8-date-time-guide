import { addDays, compareLocalDates, formatLocalDate, getDayOfWeekIndex, parseLocalDate } from './dateEngine.js'

export function countWorkingDays(start, end, holidayStrings = [], includeEnd = true) {
  if (!start || !end) return null
  const holidaySet = new Set(
    holidayStrings
      .map((s) => parseLocalDate(s))
      .filter(Boolean)
      .map(formatLocalDate)
  )

  const cmp = compareLocalDates(start, end)
  const inverted = cmp > 0
  const from = inverted ? end : start
  const to = inverted ? start : end

  let workingDays = 0
  let weekendDays = 0
  let holidayHits = 0
  let cursor = { ...from }

  while (includeEnd ? compareLocalDates(cursor, to) <= 0 : compareLocalDates(cursor, to) < 0) {
    const dow = getDayOfWeekIndex(cursor)
    const key = formatLocalDate(cursor)
    if (dow === 0 || dow === 6) {
      weekendDays++
    } else if (holidaySet.has(key)) {
      holidayHits++
    } else {
      workingDays++
    }
    cursor = addDays(cursor, 1)
  }

  return {
    workingDays: inverted ? -workingDays : workingDays,
    weekendDays,
    holidayHits,
    inverted
  }
}
