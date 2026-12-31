---
title: "Mistakes & Interviews (DateTimeFormatter)"
description: "The infamous YYYY vs yyyy bug, mm vs MM trap, STRICT mode uuuu rule, and top interview questions."
module: "DateTimeFormatter"
section: "classes"
difficulty: "Intermediate"
readTime: "4 min"
keywords: ["YYYY vs yyyy", "MM vs mm", "HH vs hh", "STRICT", "uuuu", "interview questions"]
---

## Common Mistakes

::: mistake 1. Using Uppercase `YYYY` Instead of Lowercase `yyyy`
`YYYY` is **week-based year**, NOT calendar year! On **December 30, 2024** (which belongs to ISO week 1 of 2025), `"YYYY-MM-dd"` outputs **`2025-12-30`** — off by a full year! Always use `yyyy` (or `uuuu` in `STRICT` mode).
:::

::: mistake 2. Confusing `MM` (Month) with `mm` (Minutes)
`"dd/mm/yyyy"` prints minutes instead of the month. Always use uppercase **`MM`** for months and lowercase **`mm`** for minutes.
:::

::: mistake 3. Using `yyyy` with `ResolverStyle.STRICT`
With `STRICT`, `yyyy` means "year-of-era" and requires an era (`G` like `AD`). Without `G`, parsing throws `DateTimeParseException: Unable to obtain LocalDate`! Use **`uuuu`** with `ResolverStyle.STRICT`.
:::

::: mistake 4. Parsing Unspecified Case (`am`/`pm`) or Non-English Month Names
`"15 Mar 2025"` fails on a machine whose default locale is French or German unless you explicitly pass `Locale.ENGLISH` / `Locale.US`.
:::

## Interview Questions

::: interview Q1: Is it safe to store `DateTimeFormatter` in a `public static final` field?
Yes! Unlike `SimpleDateFormat`, `DateTimeFormatter` is immutable and completely thread-safe. Sharing static instances improves performance and avoids repeatedly parsing pattern strings.
:::

::: interview Q2: What is the difference between `HH` and `hh` in a pattern?
`HH` is the **24-hour clock** (`00–23`). `hh` is the **12-hour clock** (`01–12`) and should always be paired with `a` (AM/PM marker), especially when parsing.
:::

::: interview Q3: Why does `DateTimeFormatter.ofPattern("dd/MM/yyyy")` silently turn `"31/02/2025"` into `2025-02-28`?
Because the default `ResolverStyle` is `SMART`, which clamps invalid day-of-month values to the last valid day of that month. Switch to `.withResolverStyle(ResolverStyle.STRICT)` with `uuuu` to reject impossible calendar dates.
:::
