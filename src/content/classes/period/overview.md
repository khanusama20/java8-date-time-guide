---
title: "Period Overview & Creation"
description: "Date-based amounts of time (years, months, days) in Java 8 with factory methods and ISO-8601 parsing."
module: "Period"
section: "classes"
difficulty: "Beginner"
readTime: "4 min"
relatedPlayground: "/playgrounds/age-calculator"
keywords: ["Period", "Period.between", "Period.of", "Period.parse", "ZERO", "ISO-8601"]
---

`java.time.Period` models a **date-based amount of time** in human calendar units: **years, months, and days** — for example `"2 years, 3 months, and 5 days"` (`P2Y3M5D`).

## When to Use `Period`
- Calculating **age** from date of birth
- Calculating **employee tenure / experience**
- Subscription lengths ("3 months free trial", "1 year warranty")
- Adding a calendar day across Daylight Saving Time without shifting the wall-clock hour

Use [`Duration`](/classes/duration/overview) instead when you need exact hours, minutes, seconds, or nanoseconds.

## Constants & Factory Methods

| Member | Parameters | Return Type | Notes |
|---|---|---|---|
| `Period.ZERO` | constant | `Period` | `P0D` (zero years, months, days) |
| `Period.of(y, m, d)` | `int, int, int` | `Period` | Creates combined period |
| `Period.ofYears(y)` | `int` | `Period` | Years only |
| `Period.ofMonths(m)` | `int` | `Period` | Months only |
| `Period.ofWeeks(w)` | `int` | `Period` | Stores as `w * 7` days |
| `Period.ofDays(d)` | `int` | `Period` | Days only |
| `Period.between(start, end)` | `LocalDate, LocalDate` | `Period` | Start inclusive, end exclusive |
| `Period.from(amount)` | `TemporalAmount` | `Period` | Converts from another date-based `TemporalAmount` |
| `Period.parse(text)` | `CharSequence` | `Period` | Parses ISO-8601 `PnYnMnD` or `PnW` |

```java [CreatePeriodExample.java]
import java.time.LocalDate;
import java.time.Period;

public class CreatePeriodExample {
    public static void main(String[] args) {
        Period p1 = Period.of(1, 6, 15);
        Period p2 = Period.ofWeeks(3); // stored as 21 days
        Period p3 = Period.parse("P2Y3M10D");

        LocalDate dob = LocalDate.of(1998, 5, 20);
        LocalDate ref = LocalDate.of(2025, 3, 15);
        Period age = Period.between(dob, ref);

        System.out.println("p1:  " + p1);
        System.out.println("p2:  " + p2 + " (days=" + p2.getDays() + ")");
        System.out.println("p3:  " + p3);
        System.out.println("age: " + age + " -> "
                + age.getYears() + "y " + age.getMonths() + "m " + age.getDays() + "d");
    }
}
```

::: output
```text
p1:  P1Y6M15D
p2:  P21D (days=21)
p3:  P2Y3M10D
age: P26Y9M23D -> 26y 9m 23d
```
:::
