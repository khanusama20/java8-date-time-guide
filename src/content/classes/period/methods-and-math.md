---
title: "Methods, Math & Normalization (Period)"
description: "Getters, arithmetic, multipliedBy, negated, normalized, toTotalMonths, and applying Period to dates."
module: "Period"
section: "classes"
difficulty: "Beginner"
readTime: "4 min"
relatedPlayground: "/playgrounds/date-difference"
keywords: ["getYears", "getMonths", "getDays", "isZero", "isNegative", "normalized", "toTotalMonths", "plusMonths", "negated"]
---

## Key Methods

| Category | Methods | Return Type |
|---|---|---|
| Getters | `getYears()`, `getMonths()`, `getDays()`, `get(TemporalUnit)`, `getUnits()` | `int` / `long` / `List<TemporalUnit>` |
| State | `isZero()`, `isNegative()` | `boolean` |
| Adjust | `withYears(int)`, `withMonths(int)`, `withDays(int)` | `Period` |
| Arithmetic | `plus*`, `minus*`, `multipliedBy(int)`, `negated()` | `Period` |
| Normalize | `normalized()` *(rolls months into years ONLY)* | `Period` |
| Totals | `toTotalMonths()` (`years * 12 + months`, ignores days) | `long` |
| Apply | `addTo(Temporal)`, `subtractFrom(Temporal)` | `Temporal` |

```java [PeriodMathExample.java]
import java.time.LocalDate;
import java.time.Period;

public class PeriodMathExample {
    public static void main(String[] args) {
        Period raw = Period.of(1, 15, 40);
        Period norm = raw.normalized(); // days stay 40!

        Period doubled = Period.of(0, 6, 5).multipliedBy(2);
        Period negative = Period.between(LocalDate.of(2025, 5, 1), LocalDate.of(2025, 3, 1));

        LocalDate base = LocalDate.of(2025, 1, 10);
        LocalDate applied = (LocalDate) Period.ofMonths(2).addTo(base);

        System.out.println("raw:           " + raw);
        System.out.println("normalized:    " + norm);
        System.out.println("toTotalMonths: " + raw.toTotalMonths());
        System.out.println("doubled:       " + doubled);
        System.out.println("negative?      " + negative.isNegative() + " (" + negative + ")");
        System.out.println("applied:       " + applied);
    }
}
```

::: output
```text
raw:           P1Y15M40D
normalized:    P2Y3M40D
toTotalMonths: 27
doubled:       P12M10D
negative?      true (P-2M)
applied:       2025-03-10
```
:::

::: info Why `normalized()` Leaves Days Alone
Because months vary in length (`28`, `29`, `30`, or `31` days), `Period` cannot convert `40 days` into months without knowing *which* calendar month you are starting from. Only `months` are rolled into `years` (12 months = 1 year).
:::
