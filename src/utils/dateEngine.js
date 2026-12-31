// Pure JavaScript date/time calculation utilities mirroring Java 8 java.time semantics
// Note: These run client-side in the browser and NEVER execute on a JVM.

const MS_PER_DAY = 86400000

export function pad(num, width = 2) {
  return String(Math.abs(Math.trunc(num))).padStart(width, '0')
}

export function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0
}

export function daysInMonth(year, month) {
  // month: 1..12
  return new Date(Date.UTC(year, month, 0)).getUTCDate()
}

export function parseLocalDate(str) {
  if (!str || typeof str !== 'string') return null
  const m = str.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/)
  if (!m) return null
  const year = Number(m[1])
  const month = Number(m[2])
  const day = Number(m[3])
  if (month < 1 || month > 12) return null
  const maxDay = daysInMonth(year, month)
  if (day < 1 || day > maxDay) return null
  return { year, month, day }
}

export function formatLocalDate({ year, month, day }) {
  return `${String(year).padStart(4, '0')}-${pad(month)}-${pad(day)}`
}

export function toUtcMs({ year, month, day }) {
  return Date.UTC(year, month - 1, day)
}

export function fromUtcMs(ms) {
  const d = new Date(ms)
  return {
    year: d.getUTCFullYear(),
    month: d.getUTCMonth() + 1,
    day: d.getUTCDate()
  }
}

export function getDayOfWeekName(ld) {
  const names = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  return names[new Date(toUtcMs(ld)).getUTCDay()]
}

export function getDayOfWeekIndex(ld) {
  // 0 = Sunday .. 6 = Saturday
  return new Date(toUtcMs(ld)).getUTCDay()
}

export function compareLocalDates(a, b) {
  const diff = toUtcMs(a) - toUtcMs(b)
  return diff === 0 ? 0 : diff < 0 ? -1 : 1
}

export function addDays(ld, delta) {
  return fromUtcMs(toUtcMs(ld) + delta * MS_PER_DAY)
}

export function addMonths(ld, delta) {
  // Matches Java 8 LocalDate.plusMonths clamping behavior (Jan 31 + 1m -> Feb 28/29)
  const totalMonths = ld.year * 12 + (ld.month - 1) + delta
  const newYear = Math.floor(totalMonths / 12)
  const newMonth = ((totalMonths % 12) + 12) % 12 + 1
  const maxDay = daysInMonth(newYear, newMonth)
  return {
    year: newYear,
    month: newMonth,
    day: Math.min(ld.day, maxDay)
  }
}

export function addYears(ld, delta) {
  const newYear = ld.year + delta
  const maxDay = daysInMonth(newYear, ld.month)
  return {
    year: newYear,
    month: ld.month,
    day: Math.min(ld.day, maxDay)
  }
}

export function withDayOfMonth(ld, day) {
  const maxDay = daysInMonth(ld.year, ld.month)
  const clamped = Math.max(1, Math.min(Math.trunc(day), maxDay))
  return { year: ld.year, month: ld.month, day: clamped }
}

export function firstDayOfMonth(ld) {
  return { year: ld.year, month: ld.month, day: 1 }
}

export function lastDayOfMonth(ld) {
  return { year: ld.year, month: ld.month, day: daysInMonth(ld.year, ld.month) }
}

export function nextDayOfWeek(ld, targetDow0Sun) {
  const cur = getDayOfWeekIndex(ld)
  const delta = ((targetDow0Sun - cur + 7) % 7) || 7
  return addDays(ld, delta)
}

// Mirrors Java 8 Period.between(startInclusive, endExclusive)
export function periodBetween(start, end) {
  let totalMonths = (end.year - start.year) * 12 + (end.month - start.month)
  let days = end.day - start.day

  if (totalMonths > 0 && days < 0) {
    totalMonths--
    const calcDate = addMonths(start, totalMonths)
    days = Math.round((toUtcMs(end) - toUtcMs(calcDate)) / MS_PER_DAY)
  } else if (totalMonths < 0 && days > 0) {
    totalMonths++
    days -= daysInMonth(end.year, end.month)
  }

  const years = Math.trunc(totalMonths / 12)
  const months = totalMonths % 12
  return {
    years,
    months,
    days,
    totalMonths,
    isNegative: years < 0 || months < 0 || days < 0,
    isZero: years === 0 && months === 0 && days === 0
  }
}

export function daysBetween(start, end) {
  return Math.round((toUtcMs(end) - toUtcMs(start)) / MS_PER_DAY)
}

export function formatIsoPeriod({ years, months, days }) {
  if (years === 0 && months === 0 && days === 0) return 'P0D'
  let out = 'P'
  if (years !== 0) out += `${years}Y`
  if (months !== 0) out += `${months}M`
  if (days !== 0) out += `${days}D`
  return out
}

export function calculateAge(dob, asOf) {
  const period = periodBetween(dob, asOf)
  const totalDays = daysBetween(dob, asOf)
  const isLeapBirthday = dob.month === 2 && dob.day === 29

  let nextBday = addYears(dob, asOf.year - dob.year)
  if (compareLocalDates(nextBday, asOf) <= 0) {
    nextBday = addYears(dob, asOf.year - dob.year + 1)
  }
  const daysToNextBirthday = daysBetween(asOf, nextBday)

  return {
    period,
    totalDays,
    totalWeeks: Math.floor(totalDays / 7),
    totalMonths: period.totalMonths,
    bornDayOfWeek: getDayOfWeekName(dob),
    isLeapBirthday,
    nextBirthday: nextBday,
    daysToNextBirthday
  }
}

// LocalTime helpers
export function parseLocalTime(str) {
  if (!str || typeof str !== 'string') return null
  const m = str.trim().match(/^(\d{2}):(\d{2})(?::(\d{2}))?$/)
  if (!m) return null
  const hour = Number(m[1])
  const minute = Number(m[2])
  const second = m[3] !== undefined ? Number(m[3]) : 0
  if (hour < 0 || hour > 23 || minute < 0 || minute > 59 || second < 0 || second > 59) return null
  return { hour, minute, second }
}

export function toSecondOfDay({ hour, minute, second }) {
  return hour * 3600 + minute * 60 + second
}

export function formatLocalTime({ hour, minute, second }, includeSeconds = true) {
  return includeSeconds ? `${pad(hour)}:${pad(minute)}:${pad(second)}` : `${pad(hour)}:${pad(minute)}`
}

export function addTimeDelta(baseTime, sign, dHours, dMinutes, dSeconds) {
  const totalDelta = sign * (Math.trunc(dHours) * 3600 + Math.trunc(dMinutes) * 60 + Math.trunc(dSeconds))
  const rawSeconds = toSecondOfDay(baseTime) + totalDelta
  const dayOffset = Math.floor(rawSeconds / 86400)
  const wrapped = ((rawSeconds % 86400) + 86400) % 86400
  const hour = Math.floor(wrapped / 3600)
  const minute = Math.floor((wrapped % 3600) / 60)
  const second = wrapped % 60
  return {
    result: { hour, minute, second },
    dayOffset,
    totalDeltaSeconds: totalDelta,
    secondOfDay: wrapped
  }
}

// LocalDateTime helpers
export function parseLocalDateTimeInput(str) {
  if (!str || typeof str !== 'string') return null
  const m = str.trim().match(/^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2}(?::\d{2})?)$/)
  if (!m) return null
  const date = parseLocalDate(m[1])
  const time = parseLocalTime(m[2])
  if (!date || !time) return null
  return { ...date, ...time }
}

export function localDateTimeToUtcMs(ldt) {
  return Date.UTC(ldt.year, ldt.month - 1, ldt.day, ldt.hour, ldt.minute, ldt.second || 0)
}

export function durationBetween(startLdt, endLdt) {
  const totalSeconds = Math.round((localDateTimeToUtcMs(endLdt) - localDateTimeToUtcMs(startLdt)) / 1000)
  const isNegative = totalSeconds < 0
  const abs = Math.abs(totalSeconds)
  const days = Math.floor(abs / 86400)
  const hours = Math.floor((abs % 86400) / 3600)
  const minutes = Math.floor((abs % 3600) / 60)
  const seconds = abs % 60

  const totalHours = Math.floor(totalSeconds / 3600)
  const totalMinutes = Math.floor(totalSeconds / 60)

  let iso = 'PT'
  const isoHours = Math.floor(abs / 3600)
  if (isoHours > 0) iso += `${isoHours}H`
  if (minutes > 0) iso += `${minutes}M`
  if (seconds > 0 || abs === 0) iso += `${seconds}S`
  if (isNegative && abs > 0) iso = '-' + iso

  return {
    totalSeconds,
    totalMinutes,
    totalHours,
    totalDays: Math.floor(totalSeconds / 86400),
    isNegative,
    isZero: totalSeconds === 0,
    parts: { days, hours, minutes, seconds },
    iso
  }
}

// Timezone helpers using Intl.DateTimeFormat
export function getOffsetMinutesAt(utcMs, timeZone) {
  const d = new Date(utcMs)
  const dtf = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  })
  const parts = {}
  dtf.formatToParts(d).forEach((p) => {
    if (p.type !== 'literal') parts[p.type] = p.value
  })
  const hr = parts.hour === '24' ? 0 : Number(parts.hour)
  const asUtc = Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day), hr, Number(parts.minute), Number(parts.second))
  return Math.round((asUtc - utcMs) / 60000)
}

export function formatOffset(offsetMinutes) {
  const sign = offsetMinutes >= 0 ? '+' : '-'
  const abs = Math.abs(offsetMinutes)
  const h = Math.floor(abs / 60)
  const m = abs % 60
  return `${sign}${pad(h)}:${pad(m)}`
}

export function zonedLocalToUtcMs(ldt, timeZone) {
  // Iteratively converge wall-clock time in timeZone to exact UTC timestamp
  const naive = Date.UTC(ldt.year, ldt.month - 1, ldt.day, ldt.hour, ldt.minute, ldt.second || 0)
  let guess = naive - getOffsetMinutesAt(naive, timeZone) * 60000
  const refined = naive - getOffsetMinutesAt(guess, timeZone) * 60000
  return refined
}

export function isDstAt(utcMs, timeZone) {
  const year = new Date(utcMs).getUTCFullYear()
  const jan = getOffsetMinutesAt(Date.UTC(year, 0, 1, 12, 0), timeZone)
  const jul = getOffsetMinutesAt(Date.UTC(year, 6, 1, 12, 0), timeZone)
  if (jan === jul) return false
  const standard = Math.min(jan, jul)
  return getOffsetMinutesAt(utcMs, timeZone) > standard
}

export function formatInTimeZone(utcMs, timeZone, locale = 'en-US') {
  const d = new Date(utcMs)
  const dateFmt = new Intl.DateTimeFormat(locale, {
    timeZone,
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  })
  const timeFmt = new Intl.DateTimeFormat(locale, {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  })
  const zoneFmt = new Intl.DateTimeFormat(locale, {
    timeZone,
    timeZoneName: 'short'
  })
  const ymdFmt = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  })
  const tzPart = zoneFmt.formatToParts(d).find((p) => p.type === 'timeZoneName')
  const offsetMin = getOffsetMinutesAt(utcMs, timeZone)
  return {
    dateText: dateFmt.format(d),
    timeText: timeFmt.format(d),
    zoneShort: tzPart ? tzPart.value : timeZone,
    offsetText: formatOffset(offsetMin),
    offsetMinutes: offsetMin,
    ymd: ymdFmt.format(d),
    isDst: isDstAt(utcMs, timeZone)
  }
}
