---
title: "Getting Started"
description: "Package imports, your first runnable Java 8 Date & Time program, and a clear mental model for human vs. machine time."
module: "Guide"
section: "guide"
difficulty: "Beginner"
readTime: "4 min"
keywords: ["imports", "hello world", "setup", "LocalDate", "LocalTime", "LocalDateTime", "ZonedDateTime"]
---

Everything covered in this documentation ships inside the standard Java 8 library — **no external dependencies or Maven/Gradle libraries are needed**.

## Required Package Imports

```java [Imports.java]
import java.time.LocalDate;
import java.time.LocalTime;
import java.time.LocalDateTime;
import java.time.Period;
import java.time.Duration;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Locale;
```

For quick learning files, you can also import `java.time.*` and `java.time.format.DateTimeFormatter`.

## Your First Runnable Java 8 Program

Save this as `FirstDateTimeExample.java` and run it with JDK 8 (or `javac --release 8`):

```java [FirstDateTimeExample.java]
import java.time.LocalDate;
import java.time.LocalTime;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Locale;

public class FirstDateTimeExample {
    public static void main(String[] args) {
        LocalDate date = LocalDate.of(2025, 3, 15);
        LocalTime time = LocalTime.of(9, 30);
        LocalDateTime dateTime = LocalDateTime.of(date, time);

        ZonedDateTime meetingUtc = dateTime.atZone(ZoneId.of("UTC"));
        ZonedDateTime meetingIst = meetingUtc.withZoneSameInstant(ZoneId.of("Asia/Kolkata"));

        DateTimeFormatter fmt = DateTimeFormatter.ofPattern("dd MMM yyyy, hh:mm a z", Locale.US);

        System.out.println("Date: " + date);
        System.out.println("Time: " + time);
        System.out.println("LocalDateTime: " + dateTime);
        System.out.println("UTC: " + meetingUtc.format(fmt));
        System.out.println("IST: " + meetingIst.format(fmt));
    }
}
```

::: output
```text
Date: 2025-03-15
Time: 09:30
LocalDateTime: 2025-03-15T09:30
UTC: 15 Mar 2025, 09:30 AM UTC
IST: 15 Mar 2025, 03:00 PM IST
```
:::

### Line-by-Line Explanation
- `LocalDate.of(2025, 3, 15)` creates March 15, 2025 (month `3` is March — not April!).
- `LocalTime.of(9, 30)` creates 09:30 AM in 24-hour format.
- `LocalDateTime.of(date, time)` combines both parts without attaching any timezone.
- `.atZone(ZoneId.of("UTC"))` interprets that wall-clock time as UTC.
- `.withZoneSameInstant(ZoneId.of("Asia/Kolkata"))` converts that exact moment to India Standard Time (`UTC+05:30`).
- `DateTimeFormatter.ofPattern(...)` formats both zoned timestamps into readable text.

## The Essential Mental Model

Before diving into individual methods, separate these two pairs in your head:

1. **Points in time:**
   - Need only a calendar date (birthday, holiday, due date)? → `LocalDate`
   - Need only a time-of-day (alarm, store opening hour)? → `LocalTime`
   - Need date + time *without* timezone (local appointment)? → `LocalDateTime`
   - Need a real moment across countries / DST (flights, global meetings, audit logs)? → `ZonedDateTime` + `ZoneId`
2. **Amounts of time:**
   - Human calendar units (years, months, days — e.g., age or subscription length)? → `Period`
   - Exact clock units (hours, minutes, seconds, nanos — e.g., request latency or shift length)? → `Duration`

::: tip Next Step
Not sure which class fits your scenario? Read [Choosing the Right Class](/guide/choosing-the-right-class) or jump straight into [LocalDate Overview](/classes/local-date/overview).
:::
