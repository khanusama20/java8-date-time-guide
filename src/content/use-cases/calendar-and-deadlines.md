---
title: "Calendar Math, Deadlines & Working Days"
description: "Add/subtract units, find first/last day of month, deadline countdowns, working days, and comparing dates and times in Java 8."
module: "Use Cases"
section: "use-cases"
difficulty: "Beginner"
readTime: "6 min"
relatedPlayground: "/playgrounds/date-difference"
keywords: ["add days", "subtract months", "first day of month", "last day of month", "deadline", "working days", "compare dates"]
---

Covers practical scenarios **#3 through #7**.

## 3–5. Add/Subtract Units, Month Bounds & Deadline Countdown

```java [CalendarAndDeadlinesExample.java]
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.time.temporal.TemporalAdjusters;

public class CalendarAndDeadlinesExample {
    public static void main(String[] args) {
        LocalDate start = LocalDate.of(2025, 3, 15);

        // #3 Add or subtract days, months, and years
        LocalDate shifted = start.plusYears(1).plusMonths(2).minusDays(10);

        // #4 First and last day of month
        LocalDate firstDay = start.with(TemporalAdjusters.firstDayOfMonth());
        LocalDate lastDay = start.with(TemporalAdjusters.lastDayOfMonth());

        // #5 Remaining days until a deadline
        LocalDate deadline = LocalDate.of(2025, 5, 1);
        long daysLeft = ChronoUnit.DAYS.between(start, deadline);

        System.out.println("Shifted date:   " + shifted);
        System.out.println("First of month: " + firstDay);
        System.out.println("Last of month:  " + lastDay);
        System.out.println("Days remaining: " + daysLeft);
    }
}
```

::: output
```text
Shifted date:   2026-05-05
First of month: 2025-03-01
Last of month:  2025-03-31
Days remaining: 47
```
:::

## 6. Calculate Working Days (Excluding Weekends & Holidays)

```java [WorkingDaysWithHolidays.java]
import java.time.DayOfWeek;
import java.time.LocalDate;
import java.util.Arrays;
import java.util.HashSet;
import java.util.Set;

public class WorkingDaysWithHolidays {
    public static long workingDaysBetween(LocalDate start, LocalDate end, Set<LocalDate> holidays) {
        if (end.isBefore(start)) {
            return -workingDaysBetween(end, start, holidays);
        }
        long count = 0;
        LocalDate cursor = start;
        while (!cursor.isAfter(end)) {
            DayOfWeek dow = cursor.getDayOfWeek();
            boolean isWeekend = (dow == DayOfWeek.SATURDAY || dow == DayOfWeek.SUNDAY);
            if (!isWeekend && !holidays.contains(cursor)) {
                count++;
            }
            cursor = cursor.plusDays(1);
        }
        return count;
    }

    public static void main(String[] args) {
        Set<LocalDate> holidays = new HashSet<LocalDate>(Arrays.asList(
                LocalDate.of(2025, 3, 14)
        ));
        long days = workingDaysBetween(
                LocalDate.of(2025, 3, 10),
                LocalDate.of(2025, 3, 16),
                holidays);
        System.out.println("Working days: " + days);
    }
}
```

::: output
```text
Working days: 4
```
:::

## 7. Compare Two Dates and Times

```java [CompareDateTimesExample.java]
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

public class CompareDateTimesExample {
    public static void main(String[] args) {
        LocalDate d1 = LocalDate.of(2025, 3, 10);
        LocalDate d2 = LocalDate.of(2025, 3, 20);
        System.out.println("d1 before d2: " + d1.isBefore(d2));

        LocalTime t1 = LocalTime.of(9, 30);
        LocalTime t2 = LocalTime.of(14, 0);
        System.out.println("t2 after t1:  " + t2.isAfter(t1));

        LocalDateTime dt1 = LocalDateTime.of(d1, t1);
        LocalDateTime dt2 = LocalDateTime.of(2025, 3, 10, 9, 30, 0);
        System.out.println("dt1 equal dt2:" + dt1.isEqual(dt2));
    }
}
```

::: output
```text
d1 before d2: true
t2 after t1:  true
dt1 equal dt2:true
```
:::
