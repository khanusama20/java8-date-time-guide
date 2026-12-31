---
title: "Interview Questions Bank"
description: "Consolidated Java 8 Date & Time interview questions and concise answers across all 7 modules."
module: "Reference"
section: "reference"
difficulty: "Intermediate"
readTime: "6 min"
keywords: ["interview questions", "java 8 date time", "LocalDate", "DateTimeFormatter", "Period vs Duration", "ZonedDateTime"]
---

Practice the most frequently asked Java 8 `java.time` interview questions. Click any question to reveal the answer.

## Core Architecture

::: interview Q1: Why did Java 8 introduce `java.time` instead of updating `java.util.Date` and `Calendar`?
Legacy `Date` and `Calendar` were **mutable**, **not thread-safe**, used confusing **0-based months** and `1900`-based years, and mixed date, time, and timezone implicitly. `java.time` fixes all of those with immutable, fluent, ISO-8601-based types.
:::

::: interview Q2: How do `LocalDateTime` and `ZonedDateTime` differ?
`LocalDateTime` stores only date and time with **no timezone or offset**. `ZonedDateTime` stores date, time, **IANA `ZoneId`**, and active **`ZoneOffset`**, making it represent a unique instant on the global timeline with full DST awareness.
:::

## `LocalDate`, `LocalTime`, `LocalDateTime`

::: interview Q3: What happens if you call `date.plusDays(5)` without assigning the result?
Nothing changes on `date` because `LocalDate` is immutable. The newly created object is discarded unless you capture it (`date = date.plusDays(5);`).
:::

::: interview Q4: What does `LocalDate.of(2024, 2, 29).plusYears(1)` return?
`2025-02-28` — it clamps `Feb 29` to the last valid day of February in a non-leap year.
:::

::: interview Q5: What does `LocalTime.of(23, 30).plusHours(2)` return?
`01:30` — `LocalTime` wraps modulo 24 hours without carrying over days.
:::

## `DateTimeFormatter`

::: interview Q6: Why is `DateTimeFormatter` better than `SimpleDateFormat`?
`DateTimeFormatter` is **immutable and thread-safe**, so it can be stored in `static final` constants and shared safely across threads without `ThreadLocal` or synchronization.
:::

::: interview Q7: Why can `"YYYY-MM-dd"` silently produce the wrong year in late December?
Uppercase `Y` is **week-based year**, not calendar year! For days in the last week of December that belong to ISO week 1 of the next year, `YYYY` prints next year's number. Always use `yyyy` (or `uuuu` with `ResolverStyle.STRICT`).
:::

## `Period` & `Duration`

::: interview Q8: Explain `Period` vs `Duration` in one sentence each.
- `Period` measures a **date-based** amount (years, months, days) for calendar concepts like age or tenure.
- `Duration` measures an **exact time-based** amount (seconds, nanoseconds) for elapsed time, timeouts, and shifts.
:::

::: interview Q9: Why does `Duration.between(localDate1, localDate2)` throw an exception?
Because `LocalDate` does not store seconds/time-of-day, so `Duration.between` throws `UnsupportedTemporalTypeException`. Use `Period.between` or `ChronoUnit.DAYS.between`.
:::

::: interview Q10: Is `Period.ofYears(1).equals(Period.ofMonths(12))` true or false?
`false` — `equals()` compares raw fields `(1, 0, 0)` vs `(0, 12, 0)`. Calling `.normalized()` converts `P12M` to `P1Y` so they match.
:::

## `ZoneId` & `ZonedDateTime`

::: interview Q11: What is the difference between `withZoneSameInstant()` and `withZoneSameLocal()`?
`withZoneSameInstant()` keeps the **exact instant on Earth** and changes the clock time to the target zone. `withZoneSameLocal()` keeps the **wall-clock text** and swaps the timezone label, changing the actual instant.
:::

::: interview Q12: Why does `zdt1.equals(zdt2)` return `false` when both represent the exact same instant in NY and London?
`equals()` compares the `ZoneId` as well as date/time/offset. Use `zdt1.isEqual(zdt2)` to compare two `ZonedDateTime` values strictly by instant.
:::
