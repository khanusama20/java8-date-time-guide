---
title: "Creating & Converting (LocalDateTime)"
description: "All Java 8 factory methods, getters, decomposition helpers, and timezone conversion methods for LocalDateTime."
module: "LocalDateTime"
section: "classes"
difficulty: "Beginner"
readTime: "5 min"
relatedPlayground: "/playgrounds/date-manipulation"
keywords: ["ofInstant", "ofEpochSecond", "toLocalDate", "toLocalTime", "atZone", "atOffset", "parse"]
---

## Creation & Parsing Methods (Java 8)

| Method | Parameters | Return Type | Notes |
|---|---|---|---|
| `now()` / `now(ZoneId)` / `now(Clock)` | none \| `ZoneId` \| `Clock` | `LocalDateTime` | Current date-time (drops timezone after reading!) |
| `of(date, time)` | `LocalDate, LocalTime` | `LocalDateTime` | Combines existing date and time |
| `of(y, m, d, h, min [, s [, ns]])` | `int` / `Month` | `LocalDateTime` | Direct numeric construction |
| `ofInstant(instant, zone)` | `Instant, ZoneId` | `LocalDateTime` | Available in Java 8! |
| `ofEpochSecond(sec, ns, offset)` | `long, int, ZoneOffset` | `LocalDateTime` | From Unix epoch seconds |
| `from(temporal)` | `TemporalAccessor` | `LocalDateTime` | Extracts from e.g. `ZonedDateTime` |
| `parse(text [, fmt])` | `CharSequence` [, `DateTimeFormatter`] | `LocalDateTime` | Parses `"2025-03-15T14:30:00"` or custom pattern |

## Decomposition & Conversion Methods

- `toLocalDate()` → `LocalDate`
- `toLocalTime()` → `LocalTime`
- `atZone(ZoneId)` → `ZonedDateTime` (attaches timezone rules)
- `atOffset(ZoneOffset)` → `OffsetDateTime`
- `toInstant(ZoneOffset)` → `Instant` *(inherited helper requiring an explicit offset)*
- `toEpochSecond(ZoneOffset)` → `long` *(inherited helper)*

```java [CreateConvertLDT.java]
import java.time.Instant;
import java.time.LocalDateTime;
import java.time.Month;
import java.time.ZoneId;
import java.time.ZoneOffset;
import java.time.ZonedDateTime;
import java.time.format.DateTimeFormatter;

public class CreateConvertLDT {
    public static void main(String[] args) {
        LocalDateTime direct = LocalDateTime.of(2025, Month.MARCH, 15, 14, 30, 0);
        LocalDateTime fromEpoch = LocalDateTime.ofEpochSecond(0, 0, ZoneOffset.UTC);
        LocalDateTime fromInstant = LocalDateTime.ofInstant(Instant.EPOCH, ZoneId.of("Asia/Kolkata"));

        DateTimeFormatter fmt = DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm");
        LocalDateTime parsed = LocalDateTime.parse("15-03-2025 14:30", fmt);

        ZonedDateTime nyTime = direct.atZone(ZoneId.of("America/New_York"));

        System.out.println("direct:      " + direct);
        System.out.println("fromEpoch:   " + fromEpoch);
        System.out.println("fromInstant: " + fromInstant);
        System.out.println("parsed:      " + parsed);
        System.out.println("nyTime:      " + nyTime);
        System.out.println("year/hour:   " + direct.getYear() + " / " + direct.getHour());
    }
}
```

::: output
```text
direct:      2025-03-15T14:30
fromEpoch:   1970-01-01T00:00
fromInstant: 1970-01-01T05:30
parsed:      2025-03-15T14:30
nyTime:      2025-03-15T14:30-04:00[America/New_York]
year/hour:   2025 / 14
```
:::
