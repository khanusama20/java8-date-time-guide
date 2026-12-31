---
title: "LocalDateTime Overview"
description: "Understanding LocalDateTime: combining LocalDate and LocalTime without timezone rules."
module: "LocalDateTime"
section: "classes"
difficulty: "Beginner"
readTime: "3 min"
relatedPlayground: "/playgrounds/date-manipulation"
keywords: ["LocalDateTime", "date and time", "no timezone", "wall clock"]
---

`java.time.LocalDateTime` represents **both a calendar date and a clock time** — such as `2025-03-15T14:30:00` — with **no timezone or UTC offset**.

Think of `LocalDateTime` as reading both a wall calendar and a wall clock in the room without writing down which city you're in.

## When to Use `LocalDateTime`

- Local appointment reminders ("Dentist on March 15 at 2:30 PM local time")
- Storing event times that are explicitly paired with a separate `ZoneId` column
- Intermediate step before calling `.atZone(zoneId)` to construct a [`ZonedDateTime`](/classes/zoned-date-time/zoned-date-time-overview)
- Batch job schedules tied to local business time

**Do NOT use `LocalDateTime` alone for:**
- Distributed server logs or audit timestamps across regions → use `ZonedDateTime` (in UTC) or epoch/Instant
- International flight times or global webinars → use `ZonedDateTime` + `ZoneId`

## Quick Example

```java [LocalDateTimeIntro.java]
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

public class LocalDateTimeIntro {
    public static void main(String[] args) {
        LocalDate date = LocalDate.of(2025, 3, 15);
        LocalTime time = LocalTime.of(14, 30);
        LocalDateTime meeting = LocalDateTime.of(date, time);

        System.out.println("Meeting: " + meeting);
        System.out.println("Date:    " + meeting.toLocalDate());
        System.out.println("Time:    " + meeting.toLocalTime());
    }
}
```

::: output
```text
Meeting: 2025-03-15T14:30
Date:    2025-03-15
Time:    14:30
```
:::
