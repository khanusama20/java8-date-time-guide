---
title: "Parsing & Formatting"
description: "Parse strings safely into Java 8 date/time objects and format them into multiple output patterns."
module: "Use Cases"
section: "use-cases"
difficulty: "Beginner"
readTime: "4 min"
relatedPlayground: "/playgrounds/date-formatter"
keywords: ["parse", "format", "DateTimeFormatter", "ResolverStyle.STRICT", "multiple patterns"]
---

Covers practical scenarios **#8 and #9**.

## 8 & 9. Parse Input Strings and Format into Multiple Patterns

```java [ParseAndFormatRecipes.java]
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.time.format.ResolverStyle;
import java.util.Locale;

public class ParseAndFormatRecipes {
    private static final DateTimeFormatter STRICT_IN =
            DateTimeFormatter.ofPattern("dd/MM/uuuu").withResolverStyle(ResolverStyle.STRICT);
    private static final DateTimeFormatter US_LONG =
            DateTimeFormatter.ofPattern("EEEE, MMMM d, yyyy", Locale.US);
    private static final DateTimeFormatter COMPACT =
            DateTimeFormatter.BASIC_ISO_DATE;
    private static final DateTimeFormatter DISPLAY_DT =
            DateTimeFormatter.ofPattern("dd-MMM-yyyy hh:mm a", Locale.US);

    public static void main(String[] args) {
        // #8 Parse date string into LocalDate
        LocalDate parsedDate = LocalDate.parse("15/03/2025", STRICT_IN);
        LocalDateTime parsedDateTime = LocalDateTime.parse(
                "2025-03-15 16:45", DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm"));

        // #9 Format into multiple patterns
        System.out.println("ISO:     " + parsedDate);
        System.out.println("US Long: " + parsedDate.format(US_LONG));
        System.out.println("Compact: " + parsedDate.format(COMPACT));
        System.out.println("DT Out:  " + parsedDateTime.format(DISPLAY_DT));
    }
}
```

::: output
```text
ISO:     2025-03-15
US Long: Saturday, March 15, 2025
Compact: 20250315
DT Out:  15-Mar-2025 04:45 PM
```
:::

::: playground /playgrounds/date-formatter | Date Formatter Playground
Preview multiple Java 8 patterns and copy the generated `DateTimeFormatter` code.
:::
