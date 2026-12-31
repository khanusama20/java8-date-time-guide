---
title: "LocalDate Overview"
description: "What LocalDate is, why it exists, when to use it, and how immutability keeps your calendar logic safe."
module: "LocalDate"
section: "classes"
difficulty: "Beginner"
readTime: "4 min"
relatedPlayground: "/playgrounds/date-manipulation"
keywords: ["LocalDate", "java.time.LocalDate", "immutability", "date only", "ISO-8601"]
---

`java.time.LocalDate` represents a **calendar date** without a time-of-day or timezone — for example `2025-03-15`.

## Why It Exists

In legacy Java, representing a simple birthday or due date meant using `java.util.Date` or `Calendar`, both of which secretly carried hours, minutes, milliseconds, and a hidden JVM timezone. Two "equal" dates could fail `.equals()` simply because one was `00:00:00` and the other was `14:22:10`, or because of a DST shift.

`LocalDate` solves this by modeling **only** `(year, month, day)` in the ISO-8601 calendar system.

## When to Use `LocalDate`

Use `LocalDate` when the **time of day and timezone do not matter**:
- Date of birth (`1998-05-20`)
- Invoice issue dates and payment due dates
- Public holidays and leave requests
- Contract start and expiry dates
- Finding the first/last day of a month or counting working days

**Do NOT use `LocalDate` when:**
- You need hours/minutes/seconds → use [`LocalDateTime`](/classes/local-date-time/overview) or [`LocalTime`](/classes/local-time/overview)
- You need an exact global instant across countries → use [`ZonedDateTime`](/classes/zoned-date-time/zoned-date-time-overview)

## Key Properties

- **Immutable & thread-safe** — `final` class; every modifier (`with*`, `plus*`, `minus*`) returns a new `LocalDate`.
- **1-based months** — `1 = January` through `12 = December` (or use `Month.MARCH`).
- **ISO-8601 string format** — `toString()` always returns `yyyy-MM-dd`.
- **Constants in Java 8:** `LocalDate.MIN` (`-999999999-01-01`) and `LocalDate.MAX` (`+999999999-12-31`).

::: warning Note on `LocalDate.EPOCH`
`LocalDate.EPOCH` was added in **Java 9**. On Java 8, use `LocalDate.of(1970, 1, 1)` or `LocalDate.ofEpochDay(0)`.
:::

## Quick Example

```java [LocalDateQuickStart.java]
import java.time.LocalDate;
import java.time.Month;

public class LocalDateQuickStart {
    public static void main(String[] args) {
        LocalDate release = LocalDate.of(2025, Month.MARCH, 15);
        LocalDate nextWeek = release.plusDays(7);

        System.out.println("Original:  " + release);
        System.out.println("Next week: " + nextWeek);
        System.out.println("Leap year? " + release.isLeapYear());
    }
}
```

::: output
```text
Original:  2025-03-15
Next week: 2025-03-22
Leap year? false
```
:::

::: playground /playgrounds/date-manipulation | Date Manipulation Playground
Chain `plusDays`, `minusMonths`, `withDayOfMonth`, and compare results interactively in your browser.
:::
