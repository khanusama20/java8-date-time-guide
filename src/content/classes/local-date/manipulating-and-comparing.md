---
title: "Manipulating & Comparing (LocalDate)"
description: "Add, subtract, adjust, compare, convert, and compute differences between LocalDate instances using Java 8 method chaining."
module: "LocalDate"
section: "classes"
difficulty: "Beginner"
readTime: "7 min"
relatedPlayground: "/playgrounds/date-manipulation"
keywords: ["plusDays", "minusMonths", "withDayOfMonth", "TemporalAdjusters", "isBefore", "isAfter", "isEqual", "until", "atStartOfDay", "atTime", "toEpochDay"]
---

Every modification method on `LocalDate` returns a **new `LocalDate`**, which makes fluent method chaining safe and readable.

## Arithmetic (`plus*` & `minus*`)

| Methods | Parameters | Return Type | Notes |
|---|---|---|---|
| `plusDays(n)` / `minusDays(n)` | `long n` | `LocalDate` | Handles month/year/leap-year rollovers |
| `plusWeeks(n)` / `minusWeeks(n)` | `long n` | `LocalDate` | Adds/subtracts `n * 7` days |
| `plusMonths(n)` / `minusMonths(n)` | `long n` | `LocalDate` | **Clamps** day to month-end (`Jan 31 + 1m → Feb 28/29`) |
| `plusYears(n)` / `minusYears(n)` | `long n` | `LocalDate` | Clamps `Feb 29` to `Feb 28` in non-leap years |
| `plus(amount)` / `minus(amount)` | `TemporalAmount` | `LocalDate` | Accepts `Period` (NOT `Duration`!) |
| `plus(n, unit)` / `minus(n, unit)` | `long, TemporalUnit` | `LocalDate` | Accepts `ChronoUnit.DAYS`, `WEEKS`, `MONTHS`, `YEARS`, `DECADES`, etc. |

## Field Adjustment (`with*`)

- `withYear(int)`, `withMonth(int)`, `withDayOfMonth(int)`, `withDayOfYear(int)` → `LocalDate`
- `with(TemporalField field, long newValue)` → `LocalDate`
- `with(TemporalAdjuster adjuster)` → `LocalDate` (pairs cleanly with `java.time.temporal.TemporalAdjusters`)

```java [AdjustAndChainExample.java]
import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.Period;
import java.time.temporal.TemporalAdjusters;

public class AdjustAndChainExample {
    public static void main(String[] args) {
        LocalDate base = LocalDate.of(2025, 1, 31);

        // Month-end clamping in action!
        LocalDate nextMonth = base.plusMonths(1);

        // Fluent chaining: add 2 months, jump to last day, then move back 3 days
        LocalDate reportDate = base
                .plusMonths(2)
                .with(TemporalAdjusters.lastDayOfMonth())
                .minusDays(3);

        // Next Monday after base
        LocalDate nextMonday = base.with(TemporalAdjusters.next(DayOfWeek.MONDAY));

        // Add a Period object
        LocalDate renewal = base.plus(Period.of(1, 0, 15));

        System.out.println("base (unchanged): " + base);
        System.out.println("nextMonth:        " + nextMonth);
        System.out.println("reportDate:       " + reportDate);
        System.out.println("nextMonday:       " + nextMonday);
        System.out.println("renewal:          " + renewal);
    }
}
```

::: output
```text
base (unchanged): 2025-01-31
nextMonth:        2025-02-28
reportDate:       2025-03-28
nextMonday:       2025-02-03
renewal:          2026-02-15
```
:::

## Comparing & Computing Differences

| Method | Return Type | Purpose |
|---|---|---|
| `isBefore(other)` | `boolean` | Strictly earlier on calendar |
| `isAfter(other)` | `boolean` | Strictly later on calendar |
| `isEqual(other)` | `boolean` | Same calendar date (works across chronologies) |
| `compareTo(other)` | `int` | Negative, `0`, or positive for sorting |
| `until(endExclusive)` | `Period` | Broken-down `Y / M / D` difference |
| `until(endExclusive, unit)` | `long` | Total count in a single `ChronoUnit` |

```java [CompareDatesExample.java]
import java.time.LocalDate;
import java.time.Period;
import java.time.temporal.ChronoUnit;

public class CompareDatesExample {
    public static void main(String[] args) {
        LocalDate start = LocalDate.of(2025, 1, 10);
        LocalDate end = LocalDate.of(2025, 4, 25);

        System.out.println("start < end?   " + start.isBefore(end));
        System.out.println("start > end?   " + start.isAfter(end));
        System.out.println("start == end?  " + start.isEqual(end));
        System.out.println("compareTo:     " + start.compareTo(end));

        Period diff = start.until(end);
        long totalDays = start.until(end, ChronoUnit.DAYS);

        System.out.println("Period diff:   " + diff.getMonths() + " months, " + diff.getDays() + " days");
        System.out.println("Total days:    " + totalDays);
    }
}
```

::: output
```text
start < end?   true
start > end?   false
start == end?  false
compareTo:     -3
Period diff:   3 months, 15 days
Total days:    105
```
:::

## Converting `LocalDate` to Other Types

- `atStartOfDay()` → `LocalDateTime` (`00:00`)
- `atStartOfDay(ZoneId)` → `ZonedDateTime` (handles DST spring-forward at midnight safely!)
- `atTime(LocalTime)` / `atTime(hour, minute)` / `atTime(hour, minute, second)` / `atTime(hour, minute, second, nano)` → `LocalDateTime`
- `toEpochDay()` → `long` (days since `1970-01-01`)
- `format(DateTimeFormatter)` → `String`

::: tip Why `atStartOfDay(ZoneId)` Matters
In some time zones, daylight saving time jumps directly from `23:59` to `01:00` — meaning `00:00` does **not exist** on that day! `date.atStartOfDay(zone)` automatically returns the earliest valid time on that date (`01:00`).
:::
