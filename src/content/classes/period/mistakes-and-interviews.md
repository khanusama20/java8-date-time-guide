---
title: "Mistakes & Interviews (Period)"
description: "Why Period.getDays() is NOT total days, Period.equals() surprises, and Java 8 interview questions."
module: "Period"
section: "classes"
difficulty: "Intermediate"
readTime: "3 min"
keywords: ["mistakes", "interview questions", "getDays trap", "normalized", "P1Y vs P12M"]
---

## Common Mistakes

::: mistake 1. Using `Period.between(a, b).getDays()` for Total Days
Between `2025-01-01` and `2025-03-05`, `Period.between` returns `P2M4D` — so `.getDays()` returns **`4`**, NOT `63`! For total days, use `ChronoUnit.DAYS.between(start, end)`.
:::

::: mistake 2. Expecting `Period.ofYears(1).equals(Period.ofMonths(12))` to Be `true`
It returns **`false`**! `Period.equals()` compares raw fields `(1, 0, 0)` vs `(0, 12, 0)`. Call `.normalized()` on both before comparing.
:::

::: mistake 3. Applying `Period` to `LocalTime`
`LocalTime` has no calendar fields, so `LocalTime.NOON.plus(Period.ofDays(1))` throws `UnsupportedTemporalTypeException`.
:::

## Interview Questions

::: interview Q1: Why is `Period.between(start, end)` negative if `start` is after `end`?
`Period.between` is directional (`end - start`). If `start` is later than `end`, its components are negative (e.g., `P-2M-5D`) and `isNegative()` returns `true`.
:::

::: interview Q2: Does `Period.normalized()` normalize `Period.ofDays(45)` into `1 month 15 days`?
No. `normalized()` only converts excess months into years (`12 months → 1 year`). Days are left unchanged because month length depends on the calendar context.
:::
