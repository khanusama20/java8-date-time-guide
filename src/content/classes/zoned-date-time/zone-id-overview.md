---
title: "ZoneId Overview"
description: "IANA timezone identifiers, ZoneId factory methods, SHORT_IDS, display names, and DST rule inspection."
module: "ZoneId & ZonedDateTime"
section: "classes"
difficulty: "Beginner"
readTime: "4 min"
relatedPlayground: "/playgrounds/timezone-converter"
keywords: ["ZoneId", "getAvailableZoneIds", "systemDefault", "SHORT_IDS", "ofOffset", "getDisplayName", "getRules"]
---

`java.time.ZoneId` identifies a **geographical timezone region** (such as `America/New_York`, `Europe/London`, or `Asia/Kolkata`) along with all of its historical and future **Daylight Saving Time (DST)** rules.

## Why Use IANA Region IDs Instead of 3-Letter Abbreviations?

Abbreviations like `IST` (India Standard Time vs. Irish Standard Time vs. Israel Standard Time) and `CST` (Central Standard Time vs. China Standard Time) are ambiguous! Always use full IANA `"Area/Location"` IDs like `"Asia/Kolkata"` or `"America/Chicago"`.

## Key Constants & Methods (Java 8)

| Member | Parameters | Return Type | Notes |
|---|---|---|---|
| `ZoneId.SHORT_IDS` | constant | `Map<String, String>` | Legacy 3-letter alias map (use only for migration) |
| `ZoneId.systemDefault()` | none | `ZoneId` | Host JVM's default timezone |
| `ZoneId.getAvailableZoneIds()` | none | `Set<String>` | All installed IANA zone IDs (~600 entries) |
| `ZoneId.of(zoneId)` | `String` | `ZoneId` | Parses IANA ID or offset ID (`"UTC"`, `"+05:30"`) |
| `ZoneId.of(zoneId, aliasMap)` | `String, Map<String, String>` | `ZoneId` | Resolves ID using custom alias map (e.g., `SHORT_IDS`) |
| `ZoneId.ofOffset(prefix, offset)` | `String, ZoneOffset` | `ZoneId` | Fixed offset with prefix (`"UTC"`, `"GMT"`, `"UT"`) |
| `ZoneId.from(temporal)` | `TemporalAccessor` | `ZoneId` | Extracts `ZoneId` from `ZonedDateTime` |
| `getId()` | none | `String` | Canonical ID string |
| `getDisplayName(style, locale)` | `TextStyle, Locale` | `String` | Localized friendly name |
| `getRules()` | none | `ZoneRules` | Inspects offsets and DST transitions |
| `normalized()` | none | `ZoneId` | Simplifies fixed-offset ID to `ZoneOffset` |

```java [ZoneIdExample.java]
import java.time.Instant;
import java.time.ZoneId;
import java.time.ZoneOffset;
import java.time.format.TextStyle;
import java.util.Locale;
import java.util.Set;

public class ZoneIdExample {
    public static void main(String[] args) {
        ZoneId kolkata = ZoneId.of("Asia/Kolkata");
        ZoneId newYork = ZoneId.of("America/New_York");
        ZoneId fixed = ZoneId.ofOffset("UTC", ZoneOffset.ofHours(2));
        Set<String> allZones = ZoneId.getAvailableZoneIds();

        // Check DST for a known summer instant (2025-07-01T12:00:00Z)
        Instant summer = Instant.parse("2025-07-01T12:00:00Z");

        System.out.println("Total zones:    " + allZones.size());
        System.out.println("Kolkata ID:     " + kolkata.getId());
        System.out.println("NY display:     " + newYork.getDisplayName(TextStyle.FULL, Locale.US));
        System.out.println("Fixed offset:   " + fixed);
        System.out.println("NY DST in July? " + newYork.getRules().isDaylightSavings(summer));
        System.out.println("IN DST in July? " + kolkata.getRules().isDaylightSavings(summer));
    }
}
```

::: output
```text
Total zones:    600+ (exact count depends on JDK tzdata version)
Kolkata ID:     Asia/Kolkata
NY display:     Eastern Time
Fixed offset:   UTC+02:00
NY DST in July? true
IN DST in July? false
```
:::
