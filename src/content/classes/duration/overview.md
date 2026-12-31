---
title: "Duration Overview & Creation"
description: "Exact time-based amounts (seconds & nanoseconds) in Java 8 with factory methods, between(), and ISO-8601 parsing."
module: "Duration"
section: "classes"
difficulty: "Beginner"
readTime: "4 min"
relatedPlayground: "/playgrounds/duration-calculator"
keywords: ["Duration", "Duration.between", "Duration.ofHours", "Duration.parse", "ZERO", "PT"]
---

`java.time.Duration` models an **exact time-based amount** stored internally as **seconds and nanoseconds** — for example `PT2H15M30S` (2 hours, 15 minutes, 30 seconds).

## When to Use `Duration`
- Elapsed time between two `LocalTime`, `LocalDateTime`, or `ZonedDateTime` values
- API timeouts, retry backoffs, cache TTLs
- Measuring work shifts, video lengths, or stopwatch intervals

## Constants & Factory Methods (Java 8)

| Member | Parameters | Return Type | Notes |
|---|---|---|---|
| `Duration.ZERO` | constant | `Duration` | `PT0S` |
| `of(amount, unit)` | `long, TemporalUnit` | `Duration` | Exact units (no `MONTHS`/`YEARS`!) |
| `ofDays(d)` | `long` | `Duration` | Always `d * 86,400` exact seconds (ignores DST!) |
| `ofHours(h)` / `ofMinutes(m)` | `long` | `Duration` | Standard exact units |
| `ofSeconds(s)` / `ofSeconds(s, ns)` | `long` [, `long`] | `Duration` | Adjusts overflow nanos automatically |
| `ofMillis(ms)` / `ofNanos(ns)` | `long` | `Duration` | Sub-second precision |
| `between(start, end)` | `Temporal, Temporal` | `Duration` | Requires time-capable temporals (NOT `LocalDate`!) |
| `from(amount)` | `TemporalAmount` | `Duration` | Converts exact `TemporalAmount` |
| `parse(text)` | `CharSequence` | `Duration` | Parses ISO-8601 `PnDTnHnMn.nS` |

```java [CreateDurationExample.java]
import java.time.Duration;
import java.time.LocalDateTime;
import java.time.LocalTime;

public class CreateDurationExample {
    public static void main(String[] args) {
        Duration d1 = Duration.ofHours(2).plusMinutes(30);
        Duration d2 = Duration.ofDays(1); // 24 * 3600 = 86400s
        Duration d3 = Duration.parse("PT1H45M20S");
        Duration d4 = Duration.between(LocalTime.of(9, 0), LocalTime.of(17, 15));

        LocalDateTime start = LocalDateTime.of(2025, 3, 15, 9, 0, 0);
        LocalDateTime end = LocalDateTime.of(2025, 3, 16, 11, 30, 45);
        Duration span = Duration.between(start, end);

        System.out.println("d1:   " + d1);
        System.out.println("d2:   " + d2 + " (" + d2.getSeconds() + "s)");
        System.out.println("d3:   " + d3);
        System.out.println("d4:   " + d4);
        System.out.println("span: " + span);
    }
}
```

::: output
```text
d1:   PT2H30M
d2:   PT24H (86400s)
d3:   PT1H45M20S
d4:   PT8H15M
span: PT26H30M45S
```
:::
