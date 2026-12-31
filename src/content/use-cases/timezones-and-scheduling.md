---
title: "Time Zones & Global Scheduling"
description: "Convert date/time between IANA time zones and schedule events accurately for global teams."
module: "Use Cases"
section: "use-cases"
difficulty: "Intermediate"
readTime: "4 min"
relatedPlayground: "/playgrounds/timezone-converter"
keywords: ["convert timezone", "schedule event", "withZoneSameInstant", "ZonedDateTime", "ZoneId"]
---

Covers practical scenarios **#12 and #13**.

## 12 & 13. Convert Time Zones & Schedule a Multi-Region Meeting

```java [GlobalMeetingScheduler.java]
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Arrays;
import java.util.List;
import java.util.Locale;

public class GlobalMeetingScheduler {
    private static final DateTimeFormatter INVITE_FMT =
            DateTimeFormatter.ofPattern("EEE, dd MMM yyyy hh:mm a z", Locale.US);

    public static void main(String[] args) {
        // Organizer in New York schedules 09:30 AM EDT on 15 Mar 2025
        ZonedDateTime hostTime = ZonedDateTime.of(
                LocalDateTime.of(2025, 3, 15, 9, 30),
                ZoneId.of("America/New_York"));

        List<String> attendeeZones = Arrays.asList(
                "UTC",
                "Europe/London",
                "Asia/Kolkata",
                "Asia/Tokyo"
        );

        System.out.println("Host: " + hostTime.format(INVITE_FMT));
        System.out.println("--- Attendee Local Times ---");
        for (String zoneId : attendeeZones) {
            ZonedDateTime local = hostTime.withZoneSameInstant(ZoneId.of(zoneId));
            System.out.println(String.format("%-16s %s", zoneId + ":", local.format(INVITE_FMT)));
        }
    }
}
```

::: output
```text
Host: Sat, 15 Mar 2025 09:30 AM EDT
--- Attendee Local Times ---
UTC:             Sat, 15 Mar 2025 01:30 PM UTC
Europe/London:   Sat, 15 Mar 2025 01:30 PM GMT
Asia/Kolkata:    Sat, 15 Mar 2025 07:00 PM IST
Asia/Tokyo:      Sat, 15 Mar 2025 10:30 PM JST
```
:::

::: playground /playgrounds/timezone-converter | Timezone Converter Playground
Compare up to 4 target time zones side by side and inspect UTC offsets and DST indicators.
:::
