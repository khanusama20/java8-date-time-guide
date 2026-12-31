---
title: "Real-World Use Cases Hub"
description: "Complete index of all 13 practical Java 8 Date & Time scenarios covered in this documentation."
module: "Use Cases"
section: "use-cases"
difficulty: "Beginner"
readTime: "2 min"
keywords: ["use cases", "recipes", "age", "experience", "working days", "deadline", "parsing", "formatting", "duration", "timezone"]
---

Every scenario below is implemented with **strictly Java 8 syntax**, deterministic inputs, expected output, and a link to a matching interactive playground.

## Complete Scenario Index

| # | Scenario | Classes Used | Guide Page | Playground |
|---|---|---|---|---|
| 1 | Calculate age from date of birth | `LocalDate`, `Period` | [Age & Experience](/use-cases/age-and-experience) | [Age Calculator](/playgrounds/age-calculator) |
| 2 | Calculate employee experience | `LocalDate`, `Period`, `ChronoUnit` | [Age & Experience](/use-cases/age-and-experience) | [Date Difference](/playgrounds/date-difference) |
| 3 | Add or subtract days, months, and years | `LocalDate`, `LocalDateTime`, `Period` | [Calendar & Deadlines](/use-cases/calendar-and-deadlines) | [Date Manipulation](/playgrounds/date-manipulation) |
| 4 | Find first and last day of a month | `LocalDate`, `TemporalAdjusters` | [Calendar & Deadlines](/use-cases/calendar-and-deadlines) | [Date Manipulation](/playgrounds/date-manipulation) |
| 5 | Calculate remaining days until a deadline | `LocalDate`, `ChronoUnit` | [Calendar & Deadlines](/use-cases/calendar-and-deadlines) | [Date Difference](/playgrounds/date-difference) |
| 6 | Calculate working days between two dates | `LocalDate`, `DayOfWeek` | [Calendar & Deadlines](/use-cases/calendar-and-deadlines) | [Date Difference](/playgrounds/date-difference) |
| 7 | Compare two dates and times | `LocalDate`, `LocalTime`, `LocalDateTime`, `ZonedDateTime` | [Calendar & Deadlines](/use-cases/calendar-and-deadlines) | [Date Manipulation](/playgrounds/date-manipulation) |
| 8 | Parse a date string into a Java object | `DateTimeFormatter`, `LocalDate`, `LocalDateTime` | [Parsing & Formatting](/use-cases/parsing-and-formatting) | [Date Formatter](/playgrounds/date-formatter) |
| 9 | Format a date into different patterns | `DateTimeFormatter` | [Parsing & Formatting](/use-cases/parsing-and-formatting) | [Date Formatter](/playgrounds/date-formatter) |
| 10 | Calculate duration between two timestamps | `Duration`, `LocalDateTime`, `ZonedDateTime` | [Elapsed Time & Durations](/use-cases/elapsed-time-and-durations) | [Duration Calculator](/playgrounds/duration-calculator) |
| 11 | Calculate time elapsed since an event | `Duration`, `Period`, `ZonedDateTime` | [Elapsed Time & Durations](/use-cases/elapsed-time-and-durations) | [Duration Calculator](/playgrounds/duration-calculator) |
| 12 | Convert date and time between time zones | `ZoneId`, `ZonedDateTime` | [Time Zones & Scheduling](/use-cases/timezones-and-scheduling) | [Timezone Converter](/playgrounds/timezone-converter) |
| 13 | Schedule events in different time zones | `ZoneId`, `ZonedDateTime`, `DateTimeFormatter` | [Time Zones & Scheduling](/use-cases/timezones-and-scheduling) | [Timezone Converter](/playgrounds/timezone-converter) |
