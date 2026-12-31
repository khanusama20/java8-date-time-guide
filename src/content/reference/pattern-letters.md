---
title: "Pattern Letters Guide"
description: "Complete Java 8 DateTimeFormatter pattern symbol reference with examples and common pitfalls."
module: "Reference"
section: "reference"
difficulty: "Beginner"
readTime: "4 min"
relatedPlayground: "/playgrounds/date-formatter"
keywords: ["pattern letters", "DateTimeFormatter", "yyyy", "uuuu", "YYYY", "MM", "dd", "HH", "hh", "z", "Z", "X", "V"]
---

Reference table for `DateTimeFormatter.ofPattern(String pattern)` in **Java 8**.

| Symbol | Meaning | Presentation | Example |
|---|---|---|---|
| `G` | Era | Text | `AD` |
| `u` | Year (proleptic — **use with `ResolverStyle.STRICT`**) | Year | `2025`; `25` |
| `y` | Year-of-era | Year | `2025`; `25` |
| `Y` | Week-based year *(careful at year boundaries!)* | Year | `2025` |
| `D` | Day of year | Number | `74` |
| `M` / `L` | Month of year (`M` = format, `L` = standalone) | Number / Text | `3`; `03`; `Mar`; `March` |
| `d` | Day of month | Number | `5`; `05` |
| `E` | Day of week | Text | `Sat`; `Saturday` |
| `e` | Localized day of week | Number / Text | `7` (US); `Sat` |
| `a` | AM / PM marker | Text | `AM` / `PM` |
| `h` | Clock hour of AM/PM (`1–12`) | Number | `02` |
| `K` | Hour of AM/PM (`0–11`) | Number | `02` |
| `k` | Clock hour of day (`1–24`) | Number | `14` |
| `H` | Hour of day (`0–23`) | Number | `14` |
| `m` | Minute of hour (`0–59`) | Number | `05` |
| `s` | Second of minute (`0–59`) | Number | `09` |
| `S` | Fraction of second | Fraction | `123` (`SSS`) |
| `n` | Nano of second | Number | `123000000` |
| `V` | Timezone ID (`VV` only) | Zone ID | `Asia/Kolkata` |
| `z` | Timezone name | Text | `IST`; `Eastern Daylight Time` |
| `O` | Localized zone-offset | Text | `GMT+5:30` |
| `X` | Zone offset (`Z` for zero) | Offset | `+0530` (`XX`), `+05:30` (`XXX`), `Z` |
| `x` | Zone offset (`+00` for zero) | Offset | `+0530` (`xx`), `+05:30` (`xxx`) |
| `Z` | Zone offset | Offset | `+0530` (`Z`), `GMT+05:30` (`ZZZZ`) |
| `'...'` | Escaped literal text | Literal | `'at'` → `at` |
| `[...]` | Optional section (for parsing) | Syntax | `['T'HH:mm]` |

::: tip Quick Memory Trick
- **Big letters = date units that are big or tricky:** `M` (Month), `D` (Day-of-year), `H` (24h).
- **Small letters = common numeric fields:** `y` (year), `d` (day-of-month), `h` (12h), `m` (minute), `s` (second).
- **Never use `YYYY` when you mean `yyyy`!**
:::
