---
title: "Introduction"
description: "Why Java 8 replaced Date, Calendar, and SimpleDateFormat with the immutable java.time API — and the exact scope of this documentation."
module: "Guide"
section: "guide"
difficulty: "Beginner"
readTime: "4 min"
keywords: ["java.time", "JSR-310", "immutability", "thread-safe", "Date", "Calendar", "SimpleDateFormat"]
---

Before Java 8, working with dates and times in Java was notoriously error-prone. `java.util.Date` was mutable, confusingly represented both date and time, used 0-based months (`0 = January`), and shifted years by `1900`. `SimpleDateFormat` was **not thread-safe**, causing silent corruption in concurrent servers.

Java 8 introduced the **`java.time` API** (JSR-310), designed from the ground up to make date and time code clear, immutable, fluent, and safe.

## Core Design Principles

1. **Immutability & Thread Safety** — Every class in this guide (`LocalDate`, `LocalTime`, `LocalDateTime`, `DateTimeFormatter`, `Period`, `Duration`, `ZoneId`, `ZonedDateTime`) is immutable. Calling `.plusDays(5)` never modifies the original object; it returns a brand-new instance.
2. **Clear Separation of Concerns** — Calendar dates, clock times, combined date-times, timezone-aware moments, date-based periods, and time-based durations each have their own type.
3. **1-Based Human Values** — Months run `1–12` (`January = 1`), days run `1–31`, and hours use `0–23`.
4. **Fluent Method Chaining** — Methods read like natural English sentences: `LocalDate.of(2025, 3, 15).plusMonths(2).minusDays(1)`.
5. **ISO-8601 by Default** — `toString()` and default `parse()` use standard ISO-8601 strings (`2025-03-15`, `14:30:00`, `2025-03-15T14:30:00`).

## Exact Scope of This Documentation

To keep this guide laser-focused and practical, we cover **only these 7 modules** from Java 8:

| # | Class / Module | Package | Primary Purpose |
|---|---|---|---|
| 1 | [`LocalDate`](/classes/local-date/overview) | `java.time` | Calendar date (`YYYY-MM-DD`) without time or timezone |
| 2 | [`LocalTime`](/classes/local-time/overview) | `java.time` | Clock time (`HH:MM:SS.nnn`) without date or timezone |
| 3 | [`LocalDateTime`](/classes/local-date-time/overview) | `java.time` | Combined date and time without timezone |
| 4 | [`DateTimeFormatter`](/classes/date-time-formatter/overview) | `java.time.format` | Formatting and parsing date/time values |
| 5 | [`Period`](/classes/period/overview) | `java.time` | Date-based amount (years, months, days) |
| 6 | [`Duration`](/classes/duration/overview) | `java.time` | Time-based amount (seconds, nanoseconds) |
| 7 | [`ZoneId` & `ZonedDateTime`](/classes/zoned-date-time/zone-id-overview) | `java.time` | Timezone identifiers and DST-aware date-time |

::: info Supporting Types Mentioned Briefly
Some method signatures accept helper JDK 8 types such as `Month`, `DayOfWeek`, `ChronoUnit`, `TemporalAdjusters`, `FormatStyle`, `ResolverStyle`, `ZoneOffset`, `Instant`, or `Locale`. We explain them briefly where required by the 7 target classes, without turning them into separate API modules.
:::

## Legacy vs. Java 8 at a Glance

| Problem | Legacy API (Avoid) | Java 8 `java.time` (Use) |
|---|---|---|
| Represent a birthday | `new Date(98, 4, 20)` | `LocalDate.of(1998, 5, 20)` |
| Thread-safe formatting | `SimpleDateFormat` (breaks in threads) | `DateTimeFormatter` (immutable) |
| Add 10 days | `Calendar.add(DAY_OF_MONTH, 10)` (mutates!) | `date.plusDays(10)` (returns new object) |
| Month indexing | `0` = January, `11` = December | `1` = January, `12` = December |
| Time zone conversion | Manual millisecond offset math | `zdt.withZoneSameInstant(ZoneId.of(...))` |

::: tip Always Assign the Return Value
Because `java.time` objects are immutable, writing `date.plusDays(5);` alone does nothing! Always assign it: `date = date.plusDays(5);` or `LocalDate later = date.plusDays(5);`.
:::
