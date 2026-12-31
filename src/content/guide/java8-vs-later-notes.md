---
title: "Java 8 Scope & Compatibility"
description: "An explicit guardrail list of post-Java-8 APIs and syntax intentionally excluded from this documentation."
module: "Guide"
section: "guide"
difficulty: "Beginner"
readTime: "3 min"
keywords: ["Java 8", "compatibility", "Java 9", "Java 10", "datesUntil", "toHoursPart", "localizedBy"]
---

Many online tutorials accidentally mix **Java 9, 10, 11, or 17** features into "Java 8" guides, causing confusing compile errors on JDK 8 projects. Every code sample on this site is strictly compatible with **Java 8 (`--release 8`)**.

## Post-Java-8 APIs Intentionally Excluded

| API / Feature | Introduced In | Java 8 Alternative Used Here |
|---|---|---|
| `LocalDate.datesUntil(...)` | Java 9 | Standard `while (!cursor.isAfter(end))` loop |
| `LocalDate.EPOCH` | Java 9 | `LocalDate.of(1970, 1, 1)` or `LocalDate.ofEpochDay(0)` |
| `LocalDate.ofInstant(instant, zone)` | Java 9 | `LocalDateTime.ofInstant(instant, zone).toLocalDate()` |
| `LocalDate.toEpochSecond(time, offset)` | Java 9 | `date.atTime(time).toEpochSecond(offset)` |
| `LocalTime.ofInstant(instant, zone)` | Java 9 | `LocalDateTime.ofInstant(instant, zone).toLocalTime()` |
| `LocalTime.toEpochSecond(date, offset)` | Java 9 | `time.atDate(date).toEpochSecond(offset)` |
| `Duration.toDaysPart()` / `toHoursPart()` / `toMinutesPart()` / `toSecondsPart()` | Java 9 | Subtract whole units with `toHours()`, `minusHours()`, `toMinutes()`, etc. |
| `Duration.toSeconds()` | Java 9 | `duration.getSeconds()` |
| `Duration.dividedBy(Duration)` | Java 9 | Divide `getSeconds()` / `toNanos()` manually |
| `Duration.truncatedTo(TemporalUnit)` | Java 9 | Construct from `getSeconds()` / unit rounding math |
| `DateTimeFormatter.localizedBy(Locale)` | Java 10 | `.withLocale(locale)` (note: `withLocale` changes language symbols, not regional pattern order) |
| `var`, `record`, text blocks `"""`, switch expressions | Java 10–17 | Explicit Java 8 types and standard syntax |

::: warning Always Double-Check JDK 8 `Duration` Breakdowns
Java 8 gives you `toDays()`, `toHours()`, `toMinutes()`, `toMillis()`, and `toNanos()` — all returning **totals**, not remainder parts. See [Duration Methods & Conversions](/classes/duration/methods-and-math) for the exact Java 8 formula.
:::
