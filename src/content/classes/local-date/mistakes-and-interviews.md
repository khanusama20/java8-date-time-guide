---
title: "Mistakes & Interviews (LocalDate)"
description: "Common beginner mistakes with LocalDate, best practices, and frequently asked Java 8 interview questions."
module: "LocalDate"
section: "classes"
difficulty: "Intermediate"
readTime: "4 min"
relatedPlayground: "/playgrounds/date-manipulation"
keywords: ["mistakes", "best practices", "interview questions", "immutability", "equals vs isEqual", "Duration.between"]
---

## Common Mistakes

::: mistake 1. Ignoring the Return Value (Forgetting Immutability)
**Avoid:**
```java
LocalDate date = LocalDate.of(2025, 3, 15);
date.plusDays(10); // Result is discarded!
System.out.println(date); // Still 2025-03-15
```
**Prefer:**
```java
LocalDate updated = date.plusDays(10);
```
:::

::: mistake 2. Passing `Duration` to `LocalDate.plus()`
`LocalDate` has no time-of-day, so `date.plus(Duration.ofDays(1))` throws `UnsupportedTemporalTypeException` at runtime. Always use `Period.ofDays(1)` or `date.plusDays(1)`.
:::

::: mistake 3. Passing 0-Based Months Like Legacy `Calendar`
`LocalDate.of(2025, 0, 15)` throws `DateTimeException: Invalid value for MonthOfYear`. January is `1`, or even clearer: `Month.JANUARY`.
:::

::: mistake 4. Using `LocalDate.datesUntil()` on JDK 8
`datesUntil()` was introduced in **Java 9**. On Java 8, iterate with `while (!cursor.isAfter(end)) { ... cursor = cursor.plusDays(1); }`.
:::

## Best Practices
- Use `Month` enum (`Month.MARCH`) in hardcoded dates for instant readability.
- Pass an explicit `ZoneId` to `LocalDate.now(zoneId)` in server code instead of relying on host defaults.
- Store `LocalDate` for pure calendar concepts (birthdays, holidays) rather than `LocalDateTime` with fake `00:00:00`.

## Interview Questions

::: interview Q1: Why is `LocalDate` thread-safe?
`LocalDate` is a `final`, immutable class with `private final` primitive fields (`year`, `month`, `day`). None of its methods mutate state; every operation returns a new instance, so multiple threads can safely share the same `LocalDate` without synchronization.
:::

::: interview Q2: What happens when you execute `LocalDate.of(2025, 1, 31).plusMonths(1)`?
It returns `2025-02-28` (and `2024-02-29` in a leap year). Java automatically clamps the day-of-month to the last valid day of the resulting month instead of throwing an exception or spilling into March.
:::

::: interview Q3: What is the difference between `equals()` and `isEqual()` on `LocalDate`?
`equals()` checks both the date **and** that both objects are `LocalDate` (ISO chronology). `isEqual()` compares the chronological point on the calendar timeline, even across different `ChronoLocalDate` implementations (such as `HijrahDate` vs `LocalDate`).
:::

::: interview Q4: How do you get the number of days between two `LocalDate` objects without using `Period.getDays()`?
Use `ChronoUnit.DAYS.between(start, end)` or `start.until(end, ChronoUnit.DAYS)`. Beware that `Period.between(start, end).getDays()` only returns the **day remainder component** (0–30), NOT total days across months/years!
:::
