---
title: "Practical Examples (LocalDate)"
description: "Complete runnable Java 8 solutions for first/last day of month, deadline countdowns, working days, and formatting."
module: "LocalDate"
section: "classes"
difficulty: "Beginner"
readTime: "5 min"
relatedPlayground: "/playgrounds/date-difference"
keywords: ["first day of month", "last day of month", "working days", "deadline", "format"]
---

These practical recipes cover the most common everyday `LocalDate` tasks using strictly Java 8 syntax.

## 1. First and Last Day of a Month

```java [MonthBoundsExample.java]
import java.time.LocalDate;
import java.time.temporal.TemporalAdjusters;

public class MonthBoundsExample {
    public static void main(String[] args) {
        LocalDate date = LocalDate.of(2024, 2, 14);

        LocalDate firstDay = date.withDayOfMonth(1);
        LocalDate lastDay = date.withDayOfMonth(date.lengthOfMonth());
        LocalDate lastViaAdjuster = date.with(TemporalAdjusters.lastDayOfMonth());

        System.out.println("First day:          " + firstDay);
        System.out.println("Last day (length):  " + lastDay);
        System.out.println("Last day (adjuster):" + lastViaAdjuster);
    }
}
```

::: output
```text
First day:          2024-02-01
Last day (length):  2024-02-29
Last day (adjuster):2024-02-29
```
:::

## 2. Counting Working Days (Java 8 Loop)

Because `LocalDate.datesUntil()` was only added in **Java 9**, use a clean `while` loop on Java 8:

```java [WorkingDaysExample.java]
import java.time.DayOfWeek;
import java.time.LocalDate;

public class WorkingDaysExample {
    public static long countWorkingDays(LocalDate startInclusive, LocalDate endInclusive) {
        long workingDays = 0;
        LocalDate cursor = startInclusive;

        while (!cursor.isAfter(endInclusive)) {
            DayOfWeek day = cursor.getDayOfWeek();
            if (day != DayOfWeek.SATURDAY && day != DayOfWeek.SUNDAY) {
                workingDays++;
            }
            cursor = cursor.plusDays(1);
        }
        return workingDays;
    }

    public static void main(String[] args) {
        LocalDate start = LocalDate.of(2025, 3, 1);  // Saturday
        LocalDate end = LocalDate.of(2025, 3, 10);   // Monday
        System.out.println("Working days: " + countWorkingDays(start, end));
    }
}
```

::: output
```text
Working days: 6
```
:::

::: playground /playgrounds/date-difference | Date Difference & Working Days
Test date ranges, weekends, and custom holiday exclusions interactively.
:::

## 3. Deadline Countdown & Formatting

```java [DeadlineExample.java]
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;

public class DeadlineExample {
    public static void main(String[] args) {
        LocalDate today = LocalDate.of(2025, 3, 15);
        LocalDate deadline = LocalDate.of(2025, 4, 30);

        long daysRemaining = ChronoUnit.DAYS.between(today, deadline);
        DateTimeFormatter fmt = DateTimeFormatter.ofPattern("EEE, dd MMM yyyy");

        System.out.println("Deadline:       " + deadline.format(fmt));
        System.out.println("Days remaining: " + daysRemaining);
    }
}
```

::: output
```text
Deadline:       Wed, 30 Apr 2025
Days remaining: 46
```
:::
