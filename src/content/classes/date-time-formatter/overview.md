---
title: "DateTimeFormatter Overview"
description: "Why DateTimeFormatter replaced SimpleDateFormat with immutable, thread-safe formatting and parsing in Java 8."
module: "DateTimeFormatter"
section: "classes"
difficulty: "Beginner"
readTime: "3 min"
relatedPlayground: "/playgrounds/date-formatter"
keywords: ["DateTimeFormatter", "SimpleDateFormat", "thread-safe", "immutable", "java.time.format"]
---

`java.time.format.DateTimeFormatter` converts Java 8 date/time objects into `String` text (**formatting**) and converts `String` text back into date/time objects (**parsing**).

## Why It Replaced `SimpleDateFormat`

In legacy Java, `SimpleDateFormat` mutated internal calendar fields during `format()` and `parse()`. Sharing a `static final SimpleDateFormat` across HTTP request threads caused **random wrong dates, crashes, or silent corruption**.

`DateTimeFormatter` is **completely immutable and thread-safe**. You can safely declare it once as a `private static final` constant and reuse it across thousands of concurrent threads.

## Two Ways to Format or Parse

You can call formatting from **either side** — both return the exact same result:

```java [TwoWaysToFormat.java]
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;

public class TwoWaysToFormat {
    private static final DateTimeFormatter DISPLAY_FMT =
            DateTimeFormatter.ofPattern("dd MMM yyyy");

    public static void main(String[] args) {
        LocalDate date = LocalDate.of(2025, 3, 15);

        // Style 1: call .format() on the date object
        String s1 = date.format(DISPLAY_FMT);

        // Style 2: call .format() on the formatter
        String s2 = DISPLAY_FMT.format(date);

        // Parsing back to LocalDate
        LocalDate parsed = LocalDate.parse("15 Mar 2025", DISPLAY_FMT);

        System.out.println("s1:     " + s1);
        System.out.println("s2:     " + s2);
        System.out.println("parsed: " + parsed);
    }
}
```

::: output
```text
s1:     15 Mar 2025
s2:     15 Mar 2025
parsed: 2025-03-15
```
:::

::: playground /playgrounds/date-formatter | Date Formatter Playground
Test Java 8 pattern strings, presets, and locales interactively.
:::
