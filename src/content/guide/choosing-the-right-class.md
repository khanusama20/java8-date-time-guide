---
title: "Choosing the Right Class"
description: "Quick decision guide and comparison matrix across all 7 Java 8 Date & Time modules."
module: "Guide"
section: "guide"
difficulty: "Beginner"
readTime: "3 min"
keywords: ["comparison", "when to use", "LocalDate vs LocalDateTime", "Period vs Duration", "ZonedDateTime"]
---

Picking the wrong class is the #1 source of subtle date/time bugs. Use this matrix to choose cleanly every time.

## Quick Decision Matrix

| What You Are Modeling | Correct Class | Stores Date? | Stores Time? | Timezone / DST? | Example Value |
|---|---|---|---|---|---|
| Birthday, invoice due date, public holiday | `LocalDate` | Yes | No | No | `2025-03-15` |
| Daily alarm, bus schedule, shift start time | `LocalTime` | No | Yes | No | `09:30:00` |
| Local calendar reminder (no global audience) | `LocalDateTime` | Yes | Yes | No | `2025-03-15T09:30` |
| Global meeting, flight departure/arrival, event log | `ZonedDateTime` + `ZoneId` | Yes | Yes | Yes | `2025-03-15T09:30-04:00[America/New_York]` |
| Age, employee tenure, "3 months and 10 days" | `Period` | Y/M/D amount | No | No | `P26Y9M23D` |
| Elapsed runtime, "2 hours 15 minutes 30 seconds" | `Duration` | No | Exact seconds/nanos | N/A | `PT2H15M30S` |
| String ↔ Date/Time conversion | `DateTimeFormatter` | N/A | N/A | Optional | `"dd/MM/yyyy HH:mm"` |

## Three Common Comparisons

### `LocalDateTime` vs. `ZonedDateTime`
- A `LocalDateTime` represents a **photo of a wall clock and calendar**. It cannot tell you *when* that moment actually occurred globally until you attach a `ZoneId`.
- A `ZonedDateTime` represents a **specific instant on the global timeline** *plus* the regional calendar rules (including Daylight Saving Time transitions).

### `Period` vs. `Duration`
- `Period` is **calendar-based**: adding `Period.ofDays(1)` to a `ZonedDateTime` across a DST spring-forward keeps the same wall-clock hour (say `09:00` tomorrow), even if only **23 real hours** elapsed.
- `Duration` is **exact time-based**: adding `Duration.ofHours(24)` across that same spring-forward lands at `10:00` tomorrow because exactly **24 real hours** elapsed.

### `LocalDate.until(end)` vs. `ChronoUnit.DAYS.between(start, end)`
- `Period p = start.until(end);` gives **broken-down calendar units** (e.g., `1 year, 2 months, 5 days`).
- `long days = ChronoUnit.DAYS.between(start, end);` gives the **single total count** (e.g., `431 days`).

::: mistake Calling `Duration.between` on `LocalDate`
`Duration.between(LocalDate.of(2025, 1, 1), LocalDate.of(2025, 1, 5))` compiles fine, **but throws `UnsupportedTemporalTypeException` at runtime** because `LocalDate` has no seconds/time component! Use `Period.between(...)` or `ChronoUnit.DAYS.between(...)` for `LocalDate`.
:::
