---
title: "Elapsed Time & Durations"
description: "Calculate durations between timestamps and elapsed time since an event using Java 8 Duration."
module: "Use Cases"
section: "use-cases"
difficulty: "Beginner"
readTime: "4 min"
relatedPlayground: "/playgrounds/duration-calculator"
keywords: ["duration between timestamps", "time elapsed", "Duration.between", "human readable"]
---

Covers practical scenarios **#10 and #11**.

## 10 & 11. Duration Between Timestamps & Time Elapsed Since an Event

```java [ElapsedDurationExample.java]
import java.time.Duration;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.ZonedDateTime;

public class ElapsedDurationExample {
    public static String formatHuman(Duration d) {
        boolean neg = d.isNegative();
        Duration abs = d.abs();
        long days = abs.toDays();
        long hours = abs.minusDays(days).toHours();
        long mins = abs.minusDays(days).minusHours(hours).toMinutes();
        long secs = abs.minusDays(days).minusHours(hours).minusMinutes(mins).getSeconds();

        String text = days + "d " + hours + "h " + mins + "m " + secs + "s";
        return neg ? "-" + text : text;
    }

    public static void main(String[] args) {
        // #10 Duration between two timestamps
        LocalDateTime deployStart = LocalDateTime.of(2025, 3, 15, 10, 12, 5);
        LocalDateTime deployEnd = LocalDateTime.of(2025, 3, 15, 12, 45, 50);
        Duration deployDuration = Duration.between(deployStart, deployEnd);

        // #11 Time elapsed since an event across time zones
        ZonedDateTime incidentUtc = ZonedDateTime.of(2025, 3, 14, 18, 0, 0, 0, ZoneId.of("UTC"));
        ZonedDateTime checkedIst = ZonedDateTime.of(2025, 3, 15, 22, 30, 15, 0, ZoneId.of("Asia/Kolkata"));
        Duration elapsed = Duration.between(incidentUtc, checkedIst);

        System.out.println("Deploy ISO:      " + deployDuration);
        System.out.println("Deploy readable: " + formatHuman(deployDuration));
        System.out.println("Elapsed since:   " + formatHuman(elapsed));
        System.out.println("Elapsed seconds: " + elapsed.getSeconds());
    }
}
```

::: output
```text
Deploy ISO:      PT2H33M45S
Deploy readable: 0d 2h 33m 45s
Elapsed since:   0d 23h 0m 15s
Elapsed seconds: 82815
```
:::

::: playground /playgrounds/duration-calculator | Duration Calculator
Measure exact elapsed duration between any two date-time timestamps with Java 8-safe math.
:::
