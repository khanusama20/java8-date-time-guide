---
title: "Mistakes & Interviews (LocalDateTime)"
description: "Why LocalDateTime is unsafe for global timestamps, plus common pitfalls and interview Q&A."
module: "LocalDateTime"
section: "classes"
difficulty: "Intermediate"
readTime: "3 min"
keywords: ["mistakes", "interview questions", "timezone bug", "DST", "Instant", "ZonedDateTime"]
---

## Common Mistakes

::: mistake 1. Treating `LocalDateTime.now()` as a Global Timestamp
If server A runs in `UTC` and server B runs in `Asia/Kolkata`, `LocalDateTime.now()` produces **two values 5.5 hours apart** with zero clue which timezone each came from! Use `ZonedDateTime.now(ZoneId.of("UTC"))` for server timestamps and event logs.
:::

::: mistake 2. Parsing a Date-Only String into `LocalDateTime`
`LocalDateTime.parse("2025-03-15")` throws `DateTimeParseException` because there is no time component. Parse into `LocalDate`, then call `.atStartOfDay()`.
:::

::: mistake 3. Doing DST Math with `LocalDateTime`
Adding 24 hours to a `LocalDateTime` during a Daylight Saving Time transition always adds 24 clock hours — ignoring the skipped or repeated hour. Convert to `ZonedDateTime` first when DST accuracy matters.
:::

## Interview Questions

::: interview Q1: Does `LocalDateTime` support both `Period` and `Duration`?
Yes! Because `LocalDateTime` holds both a date and a time-of-day, `ldt.plus(Period.ofMonths(1))` and `ldt.plus(Duration.ofHours(2))` both work seamlessly.
:::

::: interview Q2: How do you convert a `LocalDateTime` to Unix epoch seconds in Java 8?
Because `LocalDateTime` has no timezone, you must supply a `ZoneOffset`: `long epoch = ldt.toEpochSecond(ZoneOffset.UTC);` (or convert to `ZonedDateTime` via `ldt.atZone(zoneId).toEpochSecond()` to respect DST rules).
:::
