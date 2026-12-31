import { describe, it, expect } from 'vitest'
import { previewJavaPattern } from '../../src/utils/javaPatternPreview.js'
import { genDurationCode, genDateDifferenceCode } from '../../src/utils/javaCodeGen.js'

describe('javaPatternPreview', () => {
  const sample = { year: 2025, month: 3, day: 15, hour: 14, minute: 5, second: 9 }

  it('formats common Java 8 patterns accurately', () => {
    expect(previewJavaPattern(sample, 'dd/MM/yyyy HH:mm:ss', 'en-US').output).toBe('15/03/2025 14:05:09')
    expect(previewJavaPattern(sample, "MMM dd, yyyy 'at' hh:mm a", 'en-US').output).toMatch(/Mar 15, 2025 at 02:05 PM/i)
  })

  it('warns on uppercase YYYY week-based year', () => {
    const dec30 = { year: 2024, month: 12, day: 30, hour: 10, minute: 0, second: 0 }
    const res = previewJavaPattern(dec30, 'YYYY-MM-dd', 'en-US')
    expect(res.output).toBe('2025-12-30')
    expect(res.warnings.length).toBeGreaterThan(0)
  })

  it('flags unsupported timezone letters transparently', () => {
    const res = previewJavaPattern(sample, 'yyyy-MM-dd z', 'en-US')
    expect(res.warnings.length).toBeGreaterThan(0)
  })
})

describe('javaCodeGen - strictly Java 8', () => {
  it('never generates Java 9+ methods in Duration code', () => {
    const code = genDurationCode(
      { year: 2025, month: 3, day: 15, hour: 9, minute: 0, second: 0 },
      { year: 2025, month: 3, day: 16, hour: 12, minute: 30, second: 0 }
    )
    expect(code).not.toMatch(/toHoursPart|toMinutesPart|toSecondsPart|toDaysPart/)
    expect(code).toContain('Duration.between')
  })

  it('never generates Java 9 datesUntil in DateDifference code', () => {
    const code = genDateDifferenceCode(
      { year: 2025, month: 1, day: 1 },
      { year: 2025, month: 2, day: 1 },
      false
    )
    expect(code).not.toMatch(/\.datesUntil\(/)
    expect(code).toContain('while (')
  })
})
