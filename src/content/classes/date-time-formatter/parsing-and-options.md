---
title: "Parsing & Configuration (DateTimeFormatter)"
description: "Deep dive into parse(), parseBest(), withLocale(), withZone(), withResolverStyle(), and ResolverStyle.STRICT."
module: "DateTimeFormatter"
section: "classes"
difficulty: "Intermediate"
readTime: "5 min"
relatedPlayground: "/playgrounds/date-formatter"
keywords: ["parse", "parseBest", "parseUnresolved", "withLocale", "withZone", "withResolverStyle", "STRICT", "SMART", "LENIENT", "toFormat"]
---

Every `with*` configuration method returns a **new immutable `DateTimeFormatter`**.

## Parsing Methods

| Method | Return Type | When to Use |
|---|---|---|
| `parse(text)` | `TemporalAccessor` | Generic parse when you query fields manually |
| `parse(text, TemporalQuery<T>)` | `T` | Direct parse, e.g., `fmt.parse(s, LocalDate::from)` |
| `parseBest(text, queries...)` | `TemporalAccessor` | Input might be a `LocalDateTime` OR a `LocalDate` |
| `parse(text, ParsePosition)` | `TemporalAccessor` | Parsing a substring starting at an index |
| `parseUnresolved(text, ParsePosition)` | `TemporalAccessor` | Low-level inspection before field resolution |

## Configuration Methods (`with*`)

- `withLocale(Locale)` / `getLocale()` — controls month/day names & AM/PM symbols. *(Note: `localizedBy(Locale)` was added in Java 10 — do not use it on Java 8.)*
- `withZone(ZoneId)` / `getZone()` — overrides the timezone used when formatting or parsing.
- `withResolverStyle(ResolverStyle)` / `getResolverStyle()` — controls invalid date handling:
  - `SMART` (default): silently adjusts `2025-02-31` → `2025-02-28`!
  - `STRICT`: rejects `2025-02-31` with `DateTimeParseException`. **Requires `uuuu` instead of `yyyy`!**
  - `LENIENT`: overflows `2025-02-31` → `2025-03-03`.
- `withResolverFields(...)` / `getResolverFields()` — limits which fields resolve the parsed date.
- `withDecimalStyle(DecimalStyle)` / `withChronology(Chronology)`
- `toFormat()` / `toFormat(TemporalQuery<?>)` — adapts to legacy `java.text.Format`.

```java [StrictParsingAndBest.java]
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeParseException;
import java.time.format.ResolverStyle;
import java.time.temporal.TemporalAccessor;

public class StrictParsingAndBest {
    public static void main(String[] args) {
        // STRICT requires 'uuuu' (proleptic year) instead of 'yyyy' (year-of-era)!
        DateTimeFormatter strictFmt = DateTimeFormatter
                .ofPattern("dd/MM/uuuu")
                .withResolverStyle(ResolverStyle.STRICT);

        System.out.println("Valid strict: " + LocalDate.parse("28/02/2025", strictFmt));

        try {
            LocalDate.parse("31/02/2025", strictFmt);
        } catch (DateTimeParseException ex) {
            System.out.println("Rejected invalid date (Feb 31)!");
        }

        // parseBest handles optional time section gracefully
        DateTimeFormatter flexible = DateTimeFormatter.ofPattern("yyyy-MM-dd['T'HH:mm]");
        TemporalAccessor r1 = flexible.parseBest("2025-03-15T14:30", LocalDateTime::from, LocalDate::from);
        TemporalAccessor r2 = flexible.parseBest("2025-03-15", LocalDateTime::from, LocalDate::from);

        System.out.println("r1 type: " + r1.getClass().getSimpleName() + " -> " + r1);
        System.out.println("r2 type: " + r2.getClass().getSimpleName() + " -> " + r2);
    }
}
```

::: output
```text
Valid strict: 2025-02-28
Rejected invalid date (Feb 31)!
r1 type: LocalDateTime -> 2025-03-15T14:30
r2 type: LocalDate -> 2025-03-15
```
:::
