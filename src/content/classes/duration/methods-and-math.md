---
title: "Methods, Math & Conversions (Duration)"
description: "All Java 8 Duration getters, arithmetic, conversions, and the exact Java 8-safe H:M:S breakdown formula."
module: "Duration"
section: "classes"
difficulty: "Beginner"
readTime: "5 min"
relatedPlayground: "/playgrounds/duration-calculator"
keywords: ["getSeconds", "getNano", "toDays", "toHours", "toMinutes", "toMillis", "toNanos", "dividedBy", "multipliedBy", "abs", "negated"]
---

## Arithmetic, Getters & Comparison Methods (Java 8)

| Category | Methods | Return Type |
|---|---|---|
| Getters | `getSeconds()` → `long`, `getNano()` → `int`, `get(TemporalUnit)`, `getUnits()` | various |
| State | `isZero()`, `isNegative()` | `boolean` |
| Adjust | `withSeconds(long)`, `withNanos(int)` | `Duration` |
| Add / Sub | `plus(Duration)`, `plusDays/Hours/Minutes/Seconds/Millis/Nanos(long)` and matching `minus*` | `Duration` |
| Scale / Sign | `multipliedBy(long)`, `dividedBy(long)`, `negated()`, `abs()` | `Duration` |
| Conversions | `toDays()`, `toHours()`, `toMinutes()`, `toMillis()`, `toNanos()` *(all return **totals**!)* | `long` |
| Compare / Apply | `compareTo(Duration)`, `addTo(Temporal)`, `subtractFrom(Temporal)` | `int` / `Temporal` |

::: warning Java 9+ Methods NOT Available in Java 8
`toDaysPart()`, `toHoursPart()`, `toMinutesPart()`, `toSecondsPart()`, `toMillisPart()`, `toNanosPart()`, `toSeconds()`, `dividedBy(Duration)`, and `truncatedTo(TemporalUnit)` were all added in **Java 9**.
:::

## Java 8-Safe `D / H / M / S` Breakdown

```java [DurationBreakdownJava8.java]
import java.time.Duration;
import java.time.LocalDateTime;

public class DurationBreakdownJava8 {
    public static void main(String[] args) {
        LocalDateTime start = LocalDateTime.of(2025, 3, 15, 9, 10, 15);
        LocalDateTime end = LocalDateTime.of(2025, 3, 16, 12, 45, 50);

        Duration d = Duration.between(start, end);

        long days = d.toDays();
        long hours = d.minusDays(days).toHours();
        long minutes = d.minusDays(days).minusHours(hours).toMinutes();
        long seconds = d.minusDays(days).minusHours(hours).minusMinutes(minutes).getSeconds();

        System.out.println("ISO:      " + d);
        System.out.println("Total hr: " + d.toHours());
        System.out.println("Total mn: " + d.toMinutes());
        System.out.println("Total sc: " + d.getSeconds());
        System.out.println("Parts:    " + days + "d " + hours + "h " + minutes + "m " + seconds + "s");

        Duration half = d.dividedBy(2);
        System.out.println("Half:     " + half);
    }
}
```

::: output
```text
ISO:      PT27H35M35S
Total hr: 27
Total mn: 1655
Total sc: 99335
Parts:    1d 3h 35m 35s
Half:     PT13H47M47.5S
```
:::

::: playground /playgrounds/duration-calculator | Duration Calculator
Calculate elapsed time between any two date-time timestamps with Java 8-safe remainder math.
:::
