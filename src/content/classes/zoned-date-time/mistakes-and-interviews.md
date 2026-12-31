---
title: "Mistakes & Interviews (ZoneId & ZonedDateTime)"
description: "Common timezone bugs, equals vs isEqual on ZonedDateTime, and top Java 8 timezone interview questions."
module: "ZoneId & ZonedDateTime"
section: "classes"
difficulty: "Intermediate"
readTime: "3 min"
keywords: ["mistakes", "interview questions", "equals vs isEqual", "withZoneSameInstant", "DST", "ZoneId"]
---

## Common Mistakes

::: mistake 1. Using `withZoneSameLocal()` When You Meant to Convert Time
`withZoneSameLocal()` keeps `10:00` unchanged and just swaps the timezone label — shifting the actual moment by hours! To convert a meeting time across countries, **always use `withZoneSameInstant()`**.
:::

::: mistake 2. Using `equals()` Instead of `isEqual()` Across Zones
Two `ZonedDateTime` values representing the **exact same instant** in `America/New_York` and `Asia/Kolkata` return **`false`** for `.equals()` (because their `ZoneId` differs), but **`true`** for `.isEqual()`!
:::

::: mistake 3. Passing Ambiguous 3-Letter Zone Abbreviations
`ZoneId.of("IST")` throws `ZoneRulesException: Unknown time-zone ID: IST`! Always pass full IANA IDs such as `"Asia/Kolkata"`, `"America/New_York"`, or `"UTC"`.
:::

## Interview Questions

::: interview Q1: What is the difference between `zdt1.equals(zdt2)` and `zdt1.isEqual(zdt2)`?
`equals()` checks that the date, time, offset, **AND `ZoneId`** are identical. `isEqual()` converts both to UTC instants internally and returns `true` if they represent the exact same point in time, even if their time zones differ.
:::

::: interview Q2: When scheduling a recurring daily 9:00 AM standup across DST changes, should you add `Period.ofDays(1)` or `Duration.ofHours(24)`?
Add **`Period.ofDays(1)`** (or call `.plusDays(1)`). It preserves the **9:00 AM local wall-clock time** across spring-forward and fall-back transitions, whereas `Duration.ofHours(24)` shifts the meeting to 10:00 AM or 8:00 AM.
:::

::: interview Q3: Why can't you just use `ZoneId.of("UTC-05:00")` instead of `ZoneId.of("America/New_York")`?
A fixed offset ignores Daylight Saving Time! New York is `-05:00` in winter (EST) and `-04:00` in summer (EDT). Using the region ID `America/New_York` applies the right offset automatically for every date in history and the future.
:::
