---
title: "Manipulating & Comparing (LocalTime)"
description: "Adding/subtracting time with 24-hour wrap-around, truncation, comparison, conversion, and formatting on LocalTime."
module: "LocalTime"
section: "classes"
difficulty: "Beginner"
readTime: "5 min"
relatedPlayground: "/playgrounds/time-calculator"
keywords: ["plusHours", "minusMinutes", "truncatedTo", "toSecondOfDay", "atDate", "isBefore", "isAfter", "until"]
---

Because `LocalTime` has no date component, arithmetic **wraps around modulo 24 hours**. Adding 2 hours to `23:30` produces `01:30`.

## Manipulation, Truncation & Conversion Methods

| Category | Methods | Return Type |
|---|---|---|
| Adjustment | `withHour(int)`, `withMinute(int)`, `withSecond(int)`, `withNano(int)`, `with(TemporalAdjuster)`, `with(TemporalField, long)` | `LocalTime` |
| Truncation | `truncatedTo(TemporalUnit)` *(Java 8 supported!)* | `LocalTime` |
| Addition | `plusHours(long)`, `plusMinutes(long)`, `plusSeconds(long)`, `plusNanos(long)`, `plus(TemporalAmount)`, `plus(long, TemporalUnit)` | `LocalTime` |
| Subtraction | `minusHours(long)`, `minusMinutes(long)`, `minusSeconds(long)`, `minusNanos(long)`, `minus(TemporalAmount)`, `minus(long, TemporalUnit)` | `LocalTime` |
| Comparison | `isBefore(LocalTime)`, `isAfter(LocalTime)`, `compareTo(LocalTime)`, `equals(Object)` | `boolean` / `int` |
| Difference | `until(Temporal endExclusive, TemporalUnit unit)` | `long` |
| Conversion | `atDate(LocalDate)` → `LocalDateTime`, `toSecondOfDay()` → `int`, `toNanoOfDay()` → `long`, `format(DateTimeFormatter)` → `String` | various |

```java [LocalTimeMathExample.java]
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;
import java.util.Locale;

public class LocalTimeMathExample {
    public static void main(String[] args) {
        LocalTime start = LocalTime.of(23, 30, 45);
        LocalTime wrapped = start.plusMinutes(90); // wraps past midnight!
        LocalTime truncated = start.truncatedTo(ChronoUnit.MINUTES);

        LocalTime open = LocalTime.of(9, 0);
        LocalTime close = LocalTime.of(17, 30);
        long minutesOpen = open.until(close, ChronoUnit.MINUTES);

        LocalDateTime combined = open.atDate(LocalDate.of(2025, 3, 15));
        String formatted = close.format(DateTimeFormatter.ofPattern("hh:mm a", Locale.US));

        System.out.println("wrapped:     " + wrapped);
        System.out.println("truncated:   " + truncated);
        System.out.println("open < close:" + open.isBefore(close));
        System.out.println("minutesOpen: " + minutesOpen);
        System.out.println("secOfDay:    " + open.toSecondOfDay());
        System.out.println("combined:    " + combined);
        System.out.println("formatted:   " + formatted);
    }
}
```

::: output
```text
wrapped:     01:00:45
truncated:   23:30
open < close:true
minutesOpen: 510
secOfDay:    32400
combined:    2025-03-15T09:00
formatted:   05:30 PM
```
:::
