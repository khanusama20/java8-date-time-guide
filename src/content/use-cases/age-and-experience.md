---
title: "Age & Employee Experience"
description: "Calculate exact age from date of birth and employee tenure using LocalDate, Period, and ChronoUnit in Java 8."
module: "Use Cases"
section: "use-cases"
difficulty: "Beginner"
readTime: "4 min"
relatedPlayground: "/playgrounds/age-calculator"
keywords: ["age", "date of birth", "employee experience", "tenure", "Period.between"]
---

## 1. Calculate Age from Date of Birth

```java [AgeFromDobExample.java]
import java.time.LocalDate;
import java.time.Period;
import java.time.temporal.ChronoUnit;

public class AgeFromDobExample {
    public static void main(String[] args) {
        LocalDate dob = LocalDate.of(1998, 5, 20);
        LocalDate asOf = LocalDate.of(2025, 3, 15);

        if (dob.isAfter(asOf)) {
            throw new IllegalArgumentException("Date of birth cannot be in the future");
        }

        Period age = Period.between(dob, asOf);
        long totalDays = ChronoUnit.DAYS.between(dob, asOf);

        LocalDate nextBirthday = dob.withYear(asOf.getYear());
        if (!nextBirthday.isAfter(asOf)) {
            nextBirthday = nextBirthday.plusYears(1);
        }
        long daysToBirthday = ChronoUnit.DAYS.between(asOf, nextBirthday);

        System.out.println("Age: " + age.getYears() + " years, "
                + age.getMonths() + " months, " + age.getDays() + " days");
        System.out.println("Total days lived:  " + totalDays);
        System.out.println("Next birthday:     " + nextBirthday + " (in " + daysToBirthday + " days)");
    }
}
```

::: output
```text
Age: 26 years, 9 months, 23 days
Total days lived:  9796
Next birthday:     2025-05-20 (in 66 days)
```
:::

::: playground /playgrounds/age-calculator | Age Calculator Playground
Try different dates of birth, including leap-day birthdays (`Feb 29`), in your browser.
:::

## 2. Calculate Employee Experience

```java [EmployeeExperienceExample.java]
import java.time.LocalDate;
import java.time.Period;

public class EmployeeExperienceExample {
    public static void main(String[] args) {
        LocalDate joinDate = LocalDate.of(2019, 8, 1);
        LocalDate evaluationDate = LocalDate.of(2025, 3, 15);

        Period tenure = Period.between(joinDate, evaluationDate);

        System.out.println("Experience: "
                + tenure.getYears() + " years, "
                + tenure.getMonths() + " months, "
                + tenure.getDays() + " days");
        System.out.println("Total full months: " + tenure.toTotalMonths());
    }
}
```

::: output
```text
Experience: 5 years, 7 months, 14 days
Total full months: 67
```
:::
