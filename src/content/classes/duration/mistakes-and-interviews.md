---
title: "Mistakes & Interviews (Duration)"
description: "Common Duration pitfalls in Java 8, UnsupportedTemporalTypeException traps, and interview Q&A."
module: "Duration"
section: "classes"
difficulty: "Intermediate"
readTime: "3 min"
keywords: ["mistakes", "interview questions", "LocalDate", "toHoursPart", "DST", "getSeconds"]
---

## Common Mistakes

::: mistake 1. Calling `Duration.between()` with `LocalDate`
```java
// Throws UnsupportedTemporalTypeException: Unsupported unit: Seconds!
Duration.between(LocalDate.of(2025, 1, 1), LocalDate.of(2025, 1, 10));
```
Use `Period.between(a, b)` or `ChronoUnit.DAYS.between(a, b)` for `LocalDate`.
:::

::: mistake 2. Using Java 9's `toHoursPart()` / `toSeconds()` on JDK 8
Those methods fail to compile on Java 8. Use `d.getSeconds()` and subtract whole units (`d.minusHours(h).toMinutes()`).
:::

::: mistake 3. Assuming `Duration.ofDays(1)` Equals "Tomorrow Same Time"
Across a Daylight Saving Time transition, a day can be **23 or 25 real hours**. `Duration.ofDays(1)` is always **24 exact hours**. Use `Period.ofDays(1)` on `ZonedDateTime` for calendar days.
:::

## Interview Questions

::: interview Q1: What is the difference between `Period` and `Duration`?
`Period` represents a **date-based** amount (years, months, days) suitable for calendar math like ages and deadlines. `Duration` represents an **exact time-based** amount (seconds, nanoseconds) suitable for elapsed durations, timeouts, and timestamps.
:::

::: interview Q2: How does `Duration.getNano()` work for negative durations?
In Java 8, `getNano()` is always **non-negative (`0` to `999,999,999`)**, even when `Duration` is negative! For example, `-1.5 seconds` is stored internally as `seconds = -2` and `nanos = 500_000_000` (`-2 + 0.5 = -1.5`).
:::
