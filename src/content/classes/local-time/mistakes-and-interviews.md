---
title: "Mistakes & Interviews (LocalTime)"
description: "Common LocalTime gotchas, midnight wrap-around traps, and interview questions."
module: "LocalTime"
section: "classes"
difficulty: "Intermediate"
readTime: "3 min"
relatedPlayground: "/playgrounds/time-calculator"
keywords: ["mistakes", "interview questions", "wrap around", "24:00", "truncatedTo", "Period"]
---

## Common Mistakes

::: mistake 1. Forgetting Midnight Wrap-Around During Comparisons
If a shift starts at `22:00` and ends at `06:00`, `start.isBefore(end)` returns `false`! `LocalTime` does not know that `06:00` is the next morning. Use `LocalDateTime` whenever ranges cross midnight.
:::

::: mistake 2. Using `24:00` in `LocalTime.of(24, 0)`
`LocalTime` allows hours `0` to `23` only. `LocalTime.of(24, 0)` throws `DateTimeException`. Use `LocalTime.MIDNIGHT` (`00:00`) or `LocalTime.MAX` (`23:59:59.999999999`).
:::

::: mistake 3. Passing `Period` to `LocalTime.plus()`
`LocalTime` only supports time-based amounts (`Duration`, `ChronoUnit.HOURS/MINUTES/SECONDS`). Passing `Period.ofDays(1)` throws `UnsupportedTemporalTypeException`.
:::

## Best Practices
- Use `truncatedTo(ChronoUnit.SECONDS)` or `MINUTES` before comparing timestamps when sub-second noise should be ignored.
- Use `toSecondOfDay()` when storing simple daily schedules as integer columns.

## Interview Questions

::: interview Q1: What does `LocalTime.of(23, 0).plusHours(3)` return?
It returns `02:00` without throwing any error or tracking a day overflow, because `LocalTime` wraps modulo 24 hours.
:::

::: interview Q2: Why does `LocalTime.of(14, 30, 0).toString()` omit `:00` seconds?
By specification, `LocalTime.toString()` outputs the **shortest** ISO-8601 format that preserves precision: `HH:mm` when seconds and nanos are zero, `HH:mm:ss` when nanos are zero, and fractional seconds otherwise. Use `DateTimeFormatter.ofPattern("HH:mm:ss")` if you always need seconds displayed.
:::
