---
title: "Manipulating & Comparing (LocalDateTime)"
description: "Arithmetic across midnight/months, adjustment, truncation, comparison, and formatting for LocalDateTime."
module: "LocalDateTime"
section: "classes"
difficulty: "Beginner"
readTime: "4 min"
relatedPlayground: "/playgrounds/date-manipulation"
keywords: ["plusDays", "plusHours", "minusMinutes", "truncatedTo", "isBefore", "isAfter", "isEqual", "until"]
---

`LocalDateTime` supports **both** date methods (`plusDays`, `plusMonths`, `plusYears`, `withDayOfMonth`) **and** time methods (`plusHours`, `plusMinutes`, `plusSeconds`, `truncatedTo`). Unlike `LocalTime`, adding hours smoothly rolls forward into the next day, month, or year!

```java [LocalDateTimeMathExample.java]
import java.time.Duration;
import java.time.LocalDateTime;
import java.time.Period;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;

public class LocalDateTimeMathExample {
    public static void main(String[] args) {
        LocalDateTime start = LocalDateTime.of(2025, 3, 15, 22, 45, 30);

        // Rolls cleanly across midnight to the next day!
        LocalDateTime end = start.plusHours(3).plusMinutes(30);

        // Works with BOTH Period and Duration
        LocalDateTime laterPeriod = start.plus(Period.ofDays(5));
        LocalDateTime laterDuration = start.plus(Duration.ofMinutes(90));
        LocalDateTime rounded = start.truncatedTo(ChronoUnit.HOURS);

        long hoursBetween = start.until(end, ChronoUnit.HOURS);
        DateTimeFormatter fmt = DateTimeFormatter.ofPattern("dd MMM yyyy HH:mm");

        System.out.println("start:         " + start.format(fmt));
        System.out.println("end:           " + end.format(fmt));
        System.out.println("laterPeriod:   " + laterPeriod.format(fmt));
        System.out.println("laterDuration: " + laterDuration.format(fmt));
        System.out.println("rounded:       " + rounded);
        System.out.println("start < end?   " + start.isBefore(end));
        System.out.println("hoursBetween:  " + hoursBetween);
    }
}
```

::: output
```text
start:         15 Mar 2025 22:45
end:           16 Mar 2025 02:15
laterPeriod:   20 Mar 2025 22:45
laterDuration: 16 Mar 2025 00:15
rounded:       2025-03-15T22:00
start < end?   true
hoursBetween:  3
```
:::

::: tip Method Chaining Order Matters on Month-End Dates
`LocalDate.of(2025, 1, 31).plusMonths(1).plusDays(1)` → `2025-03-01` (clamped to Feb 28, then +1 day).
`LocalDate.of(2025, 1, 31).plusDays(1).plusMonths(1)` → `2025-03-01` (Feb 1 + 1 month).
Always test order when chaining month and day operations around Jan 29–31!
:::
