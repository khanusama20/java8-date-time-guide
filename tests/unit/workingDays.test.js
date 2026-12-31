import { describe, it, expect } from 'vitest'
import { countWorkingDays } from '../../src/utils/workingDays.js'

describe('workingDays', () => {
  it('counts Mon-Fri excluding weekends', () => {
    // 2025-03-01 (Sat) through 2025-03-10 (Mon) -> 6 working days
    const res = countWorkingDays(
      { year: 2025, month: 3, day: 1 },
      { year: 2025, month: 3, day: 10 },
      [],
      true
    )
    expect(res.workingDays).toBe(6)
    expect(res.weekendDays).toBe(4)
  })

  it('excludes custom weekday holidays', () => {
    const res = countWorkingDays(
      { year: 2025, month: 3, day: 10 },
      { year: 2025, month: 3, day: 16 },
      ['2025-03-14'],
      true
    )
    expect(res.workingDays).toBe(4)
    expect(res.holidayHits).toBe(1)
  })

  it('returns negative count for inverted ranges', () => {
    const res = countWorkingDays(
      { year: 2025, month: 3, day: 16 },
      { year: 2025, month: 3, day: 10 },
      [],
      true
    )
    expect(res.workingDays).toBe(-5)
    expect(res.inverted).toBe(true)
  })
})
