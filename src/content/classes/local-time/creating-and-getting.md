---
title: "Creating & Getting Fields (LocalTime)"
description: "Factory methods, parsing, getters, and field support checks for java.time.LocalTime in Java 8."
module: "LocalTime"
section: "classes"
difficulty: "Beginner"
readTime: "4 min"
relatedPlayground: "/playgrounds/time-calculator"
keywords: ["of", "ofSecondOfDay", "ofNanoOfDay", "parse", "getHour", "getMinute", "getSecond", "getNano"]
---

Like `LocalDate`, `LocalTime` uses static factory methods with **24-hour clock values** (`hour` = `0–23`, `minute` = `0–59`, `second` = `0–59`, `nano` = `0–999_999_999`).

## Creation & Parsing Methods

| Method | Parameters | Return Type | Notes |
|---|---|---|---|
| `now()` / `now(ZoneId)` / `now(Clock)` | none \| `ZoneId` \| `Clock` | `LocalTime` | Current clock time |
| `of(h, m)` | `int, int` | `LocalTime` | Seconds & nanos default to `0` |
| `of(h, m, s)` | `int, int, int` | `LocalTime` | Nanos default to `0` |
| `of(h, m, s, ns)` | `int, int, int, int` | `LocalTime` | Full nanosecond precision |
| `ofSecondOfDay(sec)` | `long` (`0–86399`) | `LocalTime` | Offset in seconds from midnight |
| `ofNanoOfDay(nano)` | `long` | `LocalTime` | Offset in nanoseconds from midnight |
| `from(temporal)` | `TemporalAccessor` | `LocalTime` | Extracts time from `LocalDateTime` / `ZonedDateTime` |
| `parse(text)` / `parse(text, fmt)` | `CharSequence` [, `DateTimeFormatter`] | `LocalTime` | Parses ISO (`14:30:15`) or custom pattern |

::: warning Java 8 Note
`LocalTime.ofInstant(instant, zone)` was added in **Java 9**. On Java 8, write `LocalDateTime.ofInstant(instant, zone).toLocalTime()`.
:::

## Runnable Example

```java [CreateAndGetLocalTime.java]
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoField;
import java.util.Locale;

public class CreateAndGetLocalTime {
    public static void main(String[] args) {
        LocalTime t1 = LocalTime.of(14, 30);
        LocalTime t2 = LocalTime.of(14, 30, 45, 123_000_000);
        LocalTime t3 = LocalTime.ofSecondOfDay(3661); // 01:01:01
        LocalTime t4 = LocalTime.parse("08:15 PM", DateTimeFormatter.ofPattern("hh:mm a", Locale.US));

        System.out.println("t1: " + t1);
        System.out.println("t2: " + t2);
        System.out.println("t3: " + t3);
        System.out.println("t4 (24h): " + t4);
        System.out.println("Hour:   " + t2.getHour());
        System.out.println("Minute: " + t2.getMinute());
        System.out.println("Second: " + t2.getSecond());
        System.out.println("Nano:   " + t2.getNano());
        System.out.println("AM/PM:  " + t4.get(ChronoField.AMPM_OF_DAY)); // 0=AM, 1=PM
    }
}
```

::: output
```text
t1: 14:30
t2: 14:30:45.123
t3: 01:01:01
t4 (24h): 20:15
Hour:   14
Minute: 30
Second: 45
Nano:   123000000
AM/PM:  1
```
:::
