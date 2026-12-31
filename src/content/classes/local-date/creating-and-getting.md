---
title: "Creating & Getting Fields (LocalDate)"
description: "All Java 8 factory methods, parsing methods, getters, and calendar inspection helpers on LocalDate."
module: "LocalDate"
section: "classes"
difficulty: "Beginner"
readTime: "6 min"
relatedPlayground: "/playgrounds/date-manipulation"
keywords: ["now", "of", "ofYearDay", "ofEpochDay", "from", "parse", "getYear", "getMonth", "getDayOfWeek", "isLeapYear", "lengthOfMonth"]
---

`LocalDate` has **no public constructors**. You always create instances via static factory methods.

## Object Creation & Parsing Methods

| Method | Parameters | Return Type | Notes |
|---|---|---|---|
| `LocalDate.now()` | none | `LocalDate` | Today in the JVM's default timezone |
| `LocalDate.now(zone)` | `ZoneId zone` | `LocalDate` | Today in a specific timezone (e.g., `ZoneId.of("UTC")`) |
| `LocalDate.now(clock)` | `Clock clock` | `LocalDate` | Useful for deterministic unit tests |
| `LocalDate.of(year, month, day)` | `int, int, int` | `LocalDate` | Month is `1–12`; throws `DateTimeException` if invalid |
| `LocalDate.of(year, month, day)` | `int, Month, int` | `LocalDate` | Safer, self-documenting enum overload |
| `LocalDate.ofYearDay(year, dayOfYear)` | `int, int` | `LocalDate` | Day `1–365` (`366` on leap years) |
| `LocalDate.ofEpochDay(epochDay)` | `long` | `LocalDate` | Offset in days from `1970-01-01` |
| `LocalDate.from(temporal)` | `TemporalAccessor` | `LocalDate` | Extracts a date from e.g. `LocalDateTime` or `ZonedDateTime` |
| `LocalDate.parse(text)` | `CharSequence` | `LocalDate` | Parses ISO-8601 (`"2025-03-15"`) |
| `LocalDate.parse(text, formatter)` | `CharSequence, DateTimeFormatter` | `LocalDate` | Parses custom format (e.g., `"15/03/2025"`) |

```java [CreateLocalDateExample.java]
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.Month;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;

public class CreateLocalDateExample {
    public static void main(String[] args) {
        LocalDate byInts = LocalDate.of(2025, 3, 15);
        LocalDate byEnum = LocalDate.of(2025, Month.MARCH, 15);
        LocalDate byYearDay = LocalDate.ofYearDay(2025, 74);
        LocalDate byEpoch = LocalDate.ofEpochDay(0);
        LocalDate parsedIso = LocalDate.parse("2025-03-15");
        LocalDate parsedCustom = LocalDate.parse("15/03/2025", DateTimeFormatter.ofPattern("dd/MM/yyyy"));
        LocalDate fromDateTime = LocalDate.from(LocalDateTime.of(2025, 3, 15, 18, 45));
        LocalDate todayUtc = LocalDate.now(ZoneId.of("UTC"));

        System.out.println("byInts:       " + byInts);
        System.out.println("byEnum:       " + byEnum);
        System.out.println("byYearDay:    " + byYearDay);
        System.out.println("byEpoch:      " + byEpoch);
        System.out.println("parsedIso:    " + parsedIso);
        System.out.println("parsedCustom: " + parsedCustom);
        System.out.println("fromDateTime: " + fromDateTime);
        System.out.println("todayUtc:     " + (todayUtc != null));
    }
}
```

::: output
```text
byInts:       2025-03-15
byEnum:       2025-03-15
byYearDay:    2025-03-15
byEpoch:      1970-01-01
parsedIso:    2025-03-15
parsedCustom: 2025-03-15
fromDateTime: 2025-03-15
todayUtc:     true
```
:::

::: tip Prefer `LocalDate.now(zoneId)` Over `LocalDate.now()`
Calling `LocalDate.now()` depends on the server's OS timezone. In backend services, pass `ZoneId.of("UTC")` or the user's explicit `ZoneId` so dates stay predictable across environments.
:::

## Getter & Calendar Inspection Methods

| Method | Return Type | Example on `2024-02-29` |
|---|---|---|
| `getYear()` | `int` | `2024` |
| `getMonth()` | `Month` | `FEBRUARY` |
| `getMonthValue()` | `int` | `2` |
| `getDayOfMonth()` | `int` | `29` |
| `getDayOfWeek()` | `DayOfWeek` | `THURSDAY` |
| `getDayOfYear()` | `int` | `60` |
| `getEra()` | `Era` | `CE` |
| `getChronology()` | `IsoChronology` | `ISO` |
| `isLeapYear()` | `boolean` | `true` |
| `lengthOfMonth()` | `int` | `29` |
| `lengthOfYear()` | `int` | `366` |
| `get(TemporalField)` / `getLong(TemporalField)` | `int` / `long` | e.g., `ChronoField.DAY_OF_YEAR` → `60` |
| `range(TemporalField)` | `ValueRange` | e.g., `ChronoField.DAY_OF_MONTH` → `1 - 29` |
| `isSupported(TemporalField)` / `isSupported(TemporalUnit)` | `boolean` | `false` for `HOUR_OF_DAY` |

```java [InspectLocalDateExample.java]
import java.time.LocalDate;
import java.time.temporal.ChronoField;
import java.time.temporal.ChronoUnit;

public class InspectLocalDateExample {
    public static void main(String[] args) {
        LocalDate leap = LocalDate.of(2024, 2, 29);

        System.out.println("Year:         " + leap.getYear());
        System.out.println("Month enum:   " + leap.getMonth());
        System.out.println("Month value:  " + leap.getMonthValue());
        System.out.println("Day of week:  " + leap.getDayOfWeek());
        System.out.println("Day of year:  " + leap.getDayOfYear());
        System.out.println("Leap year?    " + leap.isLeapYear());
        System.out.println("Month length: " + leap.lengthOfMonth());
        System.out.println("Year length:  " + leap.lengthOfYear());
        System.out.println("Supports hrs? " + leap.isSupported(ChronoUnit.HOURS));
        System.out.println("Day range:    " + leap.range(ChronoField.DAY_OF_MONTH));
    }
}
```

::: output
```text
Year:         2024
Month enum:   FEBRUARY
Month value:  2
Day of week:  THURSDAY
Day of year:  60
Leap year?    true
Month length: 29
Year length:  366
Supports hrs? false
Day range:    1 - 29
```
:::
