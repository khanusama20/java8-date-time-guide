---
title: "LocalTime Overview & Constants"
description: "What LocalTime represents, built-in constants, and when to use it in Java 8."
module: "LocalTime"
section: "classes"
difficulty: "Beginner"
readTime: "3 min"
relatedPlayground: "/playgrounds/time-calculator"
keywords: ["LocalTime", "MIDNIGHT", "NOON", "MIN", "MAX", "24-hour", "time only"]
---

`java.time.LocalTime` represents a **time of day** without a date or timezone — such as `14:30:00` or `09:15:30.500`.

## When to Use `LocalTime`

Use `LocalTime` for recurring daily clock times that do not belong to a specific calendar date:
- Store opening and closing hours (`09:00` to `21:00`)
- Daily alarm or cron trigger times
- Bus/train timetable times
- Office shift start/end times

**Do NOT use `LocalTime` when:**
- You need to measure durations spanning across multiple days → use [`Duration`](/classes/duration/overview) with [`LocalDateTime`](/classes/local-date-time/overview)
- You need timezone conversion → use [`ZonedDateTime`](/classes/zoned-date-time/zoned-date-time-overview)

## Built-in Constants

| Constant | Value | Meaning |
|---|---|---|
| `LocalTime.MIN` | `00:00` | Start of day (minimum supported time) |
| `LocalTime.MIDNIGHT` | `00:00` | Midnight at the start of the day |
| `LocalTime.NOON` | `12:00` | Exactly midday |
| `LocalTime.MAX` | `23:59:59.999999999` | Latest representable nanosecond of a day |

```java [LocalTimeConstants.java]
import java.time.LocalTime;

public class LocalTimeConstants {
    public static void main(String[] args) {
        System.out.println("MIN:      " + LocalTime.MIN);
        System.out.println("MIDNIGHT: " + LocalTime.MIDNIGHT);
        System.out.println("NOON:     " + LocalTime.NOON);
        System.out.println("MAX:      " + LocalTime.MAX);
    }
}
```

::: output
```text
MIN:      00:00
MIDNIGHT: 00:00
NOON:     12:00
MAX:      23:59:59.999999999
```
:::

::: playground /playgrounds/time-calculator | Time Calculator
Add or subtract hours, minutes, and seconds interactively and observe midnight wrap-around behavior.
:::
