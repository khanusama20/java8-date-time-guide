---
title: "ZonedDateTime Overview"
description: "Complete guide to creating, inspecting, comparing, and formatting java.time.ZonedDateTime in Java 8."
module: "ZoneId & ZonedDateTime"
section: "classes"
difficulty: "Beginner"
readTime: "5 min"
relatedPlayground: "/playgrounds/timezone-converter"
keywords: ["ZonedDateTime", "now", "of", "ofInstant", "parse", "getZone", "getOffset", "toInstant", "toEpochSecond"]
---

`java.time.ZonedDateTime` represents a **date and time with a full IANA timezone (`ZoneId`) and active UTC offset (`ZoneOffset`)** — for example `2025-03-15T14:30+05:30[Asia/Kolkata]`.

## Creation & Parsing Methods (Java 8)

| Method | Parameters | Return Type |
|---|---|---|
| `now()` / `now(ZoneId)` / `now(Clock)` | none \| `ZoneId` \| `Clock` | `ZonedDateTime` |
| `of(date, time, zone)` | `LocalDate, LocalTime, ZoneId` | `ZonedDateTime` |
| `of(localDateTime, zone)` | `LocalDateTime, ZoneId` | `ZonedDateTime` |
| `of(y, m, d, h, min, s, ns, zone)` | `7 × int, ZoneId` | `ZonedDateTime` |
| `ofInstant(instant, zone)` | `Instant, ZoneId` | `ZonedDateTime` |
| `ofInstant(ldt, offset, zone)` | `LocalDateTime, ZoneOffset, ZoneId` | `ZonedDateTime` |
| `ofLocal(ldt, zone, preferredOffset)` | `LocalDateTime, ZoneId, ZoneOffset` | `ZonedDateTime` |
| `ofStrict(ldt, offset, zone)` | `LocalDateTime, ZoneOffset, ZoneId` | `ZonedDateTime` |
| `from(temporal)` | `TemporalAccessor` | `ZonedDateTime` |
| `parse(text [, fmt])` | `CharSequence` [, `DateTimeFormatter`] | `ZonedDateTime` |

## Getters, Comparison & Decomposition

- `getZone()` → `ZoneId`, `getOffset()` → `ZoneOffset`
- `toLocalDateTime()`, `toLocalDate()`, `toLocalTime()`, `toOffsetDateTime()`
- `toInstant()` → `Instant`, `toEpochSecond()` → `long` *(inherited from `ChronoZonedDateTime`)*
- `isBefore(...)`, `isAfter(...)`, `isEqual(...)`, `compareTo(...)` — **compares by exact UTC instant**, even across two completely different time zones!

```java [ZonedDateTimeOverview.java]
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Locale;

public class ZonedDateTimeOverview {
    public static void main(String[] args) {
        LocalDateTime local = LocalDateTime.of(2025, 3, 15, 10, 0);
        ZonedDateTime ny = ZonedDateTime.of(local, ZoneId.of("America/New_York"));
        ZonedDateTime london = ny.withZoneSameInstant(ZoneId.of("Europe/London"));

        DateTimeFormatter fmt = DateTimeFormatter.ofPattern("dd MMM yyyy HH:mm z (XXX)", Locale.US);

        System.out.println("NY:       " + ny.format(fmt));
        System.out.println("London:   " + london.format(fmt));
        System.out.println("Same instant? " + ny.isEqual(london));
        System.out.println("NY offset:    " + ny.getOffset());
        System.out.println("Zone ID:      " + ny.getZone());
        System.out.println("Epoch sec:    " + ny.toEpochSecond());
    }
}
```

::: output
```text
NY:       15 Mar 2025 10:00 EDT (-04:00)
London:   15 Mar 2025 14:00 GMT (Z)
Same instant? true
NY offset:    -04:00
Zone ID:      America/New_York
Epoch sec:    1742047200
```
:::

::: playground /playgrounds/timezone-converter | Timezone Converter
Compare multiple IANA time zones side by side using `withZoneSameInstant` and `withZoneSameLocal`.
:::
