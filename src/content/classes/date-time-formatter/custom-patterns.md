---
title: "Custom Patterns"
description: "Mastering DateTimeFormatter.ofPattern(), critical Java 8 pattern letters, escaping literals, and optional sections."
module: "DateTimeFormatter"
section: "classes"
difficulty: "Beginner"
readTime: "5 min"
relatedPlayground: "/playgrounds/date-formatter"
keywords: ["ofPattern", "pattern letters", "yyyy", "YYYY", "MM", "dd", "HH", "hh", "literals", "optional"]
---

Use `DateTimeFormatter.ofPattern(String pattern)` or `DateTimeFormatter.ofPattern(String pattern, Locale locale)` for custom human-readable layouts.

## Most Important Pattern Letters

| Letter | Meaning | Example |
|---|---|---|
| `y` / `u` | Year (`u` is proleptic year — prefer `u` for `STRICT` parsing!) | `2025` |
| `M` | Month (`MM`=03, `MMM`=Mar, `MMMM`=March) | `03`, `Mar`, `March` |
| `d` | Day of month (`d`=5, `dd`=05) | `15` |
| `E` | Day of week (`EEE`=Sat, `EEEE`=Saturday) | `Sat`, `Saturday` |
| `H` | Hour 0–23 (24-hour clock) | `14` |
| `h` | Hour 1–12 (12-hour clock — pair with `a`) | `02` |
| `a` | AM/PM marker | `PM` |
| `m` | Minute of hour (`mm`=05) | `30` |
| `s` | Second of minute (`ss`=09) | `05` |
| `S` | Fraction of second (`SSS`=millis) | `123` |
| `z` | Timezone short/full name | `IST`, `EDT` |
| `V` | Timezone ID (`VV` = `Asia/Kolkata`) | `Asia/Kolkata` |
| `XXX` | ISO offset (`+05:30` or `Z`) | `+05:30` |

See the full table in [Pattern Letters Guide](/reference/pattern-letters).

## Escaping Literals & Optional Sections

- **Single quotes `'...'`** escape literal text (e.g., `"yyyy-MM-dd 'at' HH:mm"`). Two quotes `''` output a single apostrophe.
- **Square brackets `[...]`** mark optional sections during parsing (e.g., `"yyyy-MM-dd['T'HH:mm:ss]"`).

```java [CustomPatternsExample.java]
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Locale;

public class CustomPatternsExample {
    public static void main(String[] args) {
        LocalDateTime ldt = LocalDateTime.of(2025, 3, 15, 14, 5, 9);
        ZonedDateTime zdt = ldt.atZone(ZoneId.of("Asia/Kolkata"));

        DateTimeFormatter slash24 = DateTimeFormatter.ofPattern("dd/MM/yyyy HH:mm:ss");
        DateTimeFormatter pretty12 = DateTimeFormatter.ofPattern("EEEE, MMM dd, yyyy 'at' hh:mm a", Locale.US);
        DateTimeFormatter french = DateTimeFormatter.ofPattern("EEEE dd MMMM yyyy", Locale.FRENCH);
        DateTimeFormatter withZone = DateTimeFormatter.ofPattern("dd MMM yyyy HH:mm z (XXX) '['VV']'", Locale.US);

        System.out.println("slash24:  " + ldt.format(slash24));
        System.out.println("pretty12: " + ldt.format(pretty12));
        System.out.println("french:   " + ldt.format(french));
        System.out.println("withZone: " + zdt.format(withZone));
    }
}
```

::: output
```text
slash24:  15/03/2025 14:05:09
pretty12: Saturday, Mar 15, 2025 at 02:05 PM
french:   samedi 15 mars 2025
withZone: 15 Mar 2025 14:05 IST (+05:30) [Asia/Kolkata]
```
:::
