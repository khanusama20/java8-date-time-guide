import { describe, it, expect } from 'vitest'
import {
  isLeapYear,
  parseLocalDate,
  formatLocalDate,
  addDays,
  addMonths,
  addYears,
  periodBetween,
  calculateAge,
  addTimeDelta,
  formatLocalTime,
  durationBetween,
  zonedLocalToUtcMs,
  formatInTimeZone
} from '../../src/utils/dateEngine.js'

describe('dateEngine - LocalDate', () => {
  it('handles leap years accurately', () => {
    expect(isLeapYear(2024)).toBe(true)
    expect(isLeapYear(2000)).toBe(true)
    expect(isLeapYear(1900)).toBe(false)
    expect(isLeapYear(2025)).toBe(false)
  })

  it('rejects invalid calendar dates', () => {
    expect(parseLocalDate('2025-02-29')).toBeNull()
    expect(parseLocalDate('2024-02-29')).toEqual({ year: 2024, month: 2, day: 29 })
    expect(parseLocalDate('2025-13-01')).toBeNull()
  })

  it('clamps month-end additions like Java 8 LocalDate.plusMonths', () => {
    expect(formatLocalDate(addMonths({ year: 2025, month: 1, day: 31 }, 1))).toBe('2025-02-28')
    expect(formatLocalDate(addMonths({ year: 2024, month: 1, day: 31 }, 1))).toBe('2024-02-29')
  })

  it('clamps leap day on addYears', () => {
    expect(formatLocalDate(addYears({ year: 2024, month: 2, day: 29 }, 1))).toBe('2025-02-28')
  })

  it('adds days across year boundary', () => {
    expect(formatLocalDate(addDays({ year: 2024, month: 12, day: 30 }, 3))).toBe('2025-01-02')
  })
})

describe('dateEngine - Period & Age', () => {
  it('matches Java 8 Period.between for age example', () => {
    const p = periodBetween({ year: 1998, month: 5, day: 20 }, { year: 2025, month: 3, day: 15 })
    expect(p.years).toBe(26)
    expect(p.months).toBe(9)
    expect(p.days).toBe(23)
    expect(p.isNegative).toBe(false)
  })

  it('returns negative period when start > end', () => {
    const p = periodBetween({ year: 2025, month: 5, day: 1 }, { year: 2025, month: 3, day: 1 })
    expect(p.isNegative).toBe(true)
    expect(p.months).toBe(-2)
  })

  it('calculates age & leap birthday flag', () => {
    const age = calculateAge({ year: 2000, month: 2, day: 29 }, { year: 2025, month: 3, day: 1 })
    expect(age.isLeapBirthday).toBe(true)
    expect(age.period.years).toBe(25)
    expect(age.nextBirthday).toEqual({ year: 2026, month: 2, day: 28 })
  })
})

describe('dateEngine - LocalTime & Duration', () => {
  it('wraps midnight on LocalTime arithmetic', () => {
    const res = addTimeDelta({ hour: 23, minute: 30, second: 0 }, 1, 1, 45, 0)
    expect(formatLocalTime(res.result)).toBe('01:15:00')
    expect(res.dayOffset).toBe(1)
  })

  it('handles negative midnight wrap', () => {
    const res = addTimeDelta({ hour: 0, minute: 30, second: 0 }, -1, 1, 0, 0)
    expect(formatLocalTime(res.result)).toBe('23:30:00')
    expect(res.dayOffset).toBe(-1)
  })

  it('computes Duration breakdown matching Java 8 example', () => {
    const d = durationBetween(
      { year: 2025, month: 3, day: 15, hour: 9, minute: 10, second: 15 },
      { year: 2025, month: 3, day: 16, hour: 12, minute: 45, second: 50 }
    )
    expect(d.parts).toEqual({ days: 1, hours: 3, minutes: 35, seconds: 35 })
    expect(d.totalHours).toBe(27)
    expect(d.totalSeconds).toBe(99335)
    expect(d.iso).toBe('PT27H35M35S')
  })
})

describe('dateEngine - Timezones', () => {
  it('converts NY EDT to Asia/Kolkata accurately', () => {
    const utcMs = zonedLocalToUtcMs(
      { year: 2025, month: 3, day: 15, hour: 9, minute: 30, second: 0 },
      'America/New_York'
    )
    const ist = formatInTimeZone(utcMs, 'Asia/Kolkata')
    expect(ist.offsetText).toBe('+05:30')
    expect(ist.timeText).toMatch(/07:00:00\s*PM/i)
  })
})
