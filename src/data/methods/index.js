export const localDateMethods = [
  { name: 'now()', category: 'Creation', params: 'none | ZoneId | Clock', returns: 'LocalDate', doc: '/classes/local-date/creating-and-getting', note: 'Current date from system clock or specified zone.' },
  { name: 'of(y, m, d)', category: 'Creation', params: 'int year, int/Month month, int day', returns: 'LocalDate', doc: '/classes/local-date/creating-and-getting', note: 'Constructs a validated calendar date.' },
  { name: 'ofYearDay(y, d)', category: 'Creation', params: 'int year, int dayOfYear', returns: 'LocalDate', doc: '/classes/local-date/creating-and-getting', note: 'Creates a date from year and ordinal day (1–366).' },
  { name: 'ofEpochDay(d)', category: 'Creation', params: 'long epochDay', returns: 'LocalDate', doc: '/classes/local-date/creating-and-getting', note: 'Creates a date offset from 1970-01-01.' },
  { name: 'from(temporal)', category: 'Creation', params: 'TemporalAccessor', returns: 'LocalDate', doc: '/classes/local-date/creating-and-getting', note: 'Extracts a LocalDate from another temporal object.' },
  { name: 'parse(text, fmt)', category: 'Parsing', params: 'CharSequence [, DateTimeFormatter]', returns: 'LocalDate', doc: '/classes/local-date/creating-and-getting', note: 'Parses ISO-8601 or custom formatted date string.' },
  { name: 'getYear()', category: 'Getters', params: 'none', returns: 'int', doc: '/classes/local-date/creating-and-getting', note: 'Returns proleptic year.' },
  { name: 'getMonth() / getMonthValue()', category: 'Getters', params: 'none', returns: 'Month / int', doc: '/classes/local-date/creating-and-getting', note: 'Enum (JANUARY..DECEMBER) or 1..12.' },
  { name: 'getDayOfMonth() / getDayOfWeek() / getDayOfYear()', category: 'Getters', params: 'none', returns: 'int / DayOfWeek / int', doc: '/classes/local-date/creating-and-getting', note: 'Day fields of the date.' },
  { name: 'isLeapYear()', category: 'Calendar', params: 'none', returns: 'boolean', doc: '/classes/local-date/creating-and-getting', note: 'True if ISO leap year.' },
  { name: 'lengthOfMonth() / lengthOfYear()', category: 'Calendar', params: 'none', returns: 'int', doc: '/classes/local-date/creating-and-getting', note: '28–31 for month; 365 or 366 for year.' },
  { name: 'with*(val) / with(adjuster)', category: 'Adjustment', params: 'int | TemporalAdjuster | TemporalField, long', returns: 'LocalDate', doc: '/classes/local-date/manipulating-and-comparing', note: 'Returns copy with field or adjuster applied.' },
  { name: 'plusDays/Weeks/Months/Years(n)', category: 'Arithmetic', params: 'long n', returns: 'LocalDate', doc: '/classes/local-date/manipulating-and-comparing', note: 'Returns copy with calendar units added.' },
  { name: 'minusDays/Weeks/Months/Years(n)', category: 'Arithmetic', params: 'long n', returns: 'LocalDate', doc: '/classes/local-date/manipulating-and-comparing', note: 'Returns copy with calendar units subtracted.' },
  { name: 'plus/minus(amount | n, unit)', category: 'Arithmetic', params: 'TemporalAmount | long, TemporalUnit', returns: 'LocalDate', doc: '/classes/local-date/manipulating-and-comparing', note: 'Generic addition/subtraction using Period or ChronoUnit.' },
  { name: 'isBefore / isAfter / isEqual', category: 'Comparison', params: 'ChronoLocalDate other', returns: 'boolean', doc: '/classes/local-date/manipulating-and-comparing', note: 'Timeline comparisons between dates.' },
  { name: 'compareTo(other)', category: 'Comparison', params: 'ChronoLocalDate', returns: 'int', doc: '/classes/local-date/manipulating-and-comparing', note: 'Natural chronological ordering.' },
  { name: 'until(end)', category: 'Difference', params: 'ChronoLocalDate endExclusive', returns: 'Period', doc: '/classes/local-date/manipulating-and-comparing', note: 'Calendar period between two dates.' },
  { name: 'until(end, unit)', category: 'Difference', params: 'Temporal end, TemporalUnit unit', returns: 'long', doc: '/classes/local-date/manipulating-and-comparing', note: 'Exact count in a single unit (e.g. DAYS).' },
  { name: 'atStartOfDay([zone])', category: 'Conversion', params: 'none | ZoneId', returns: 'LocalDateTime / ZonedDateTime', doc: '/classes/local-date/manipulating-and-comparing', note: 'Midnight or earliest valid time in zone.' },
  { name: 'atTime(...)', category: 'Conversion', params: 'LocalTime | h, m [, s [, ns]]', returns: 'LocalDateTime', doc: '/classes/local-date/manipulating-and-comparing', note: 'Combines date with a time-of-day.' },
  { name: 'toEpochDay()', category: 'Conversion', params: 'none', returns: 'long', doc: '/classes/local-date/manipulating-and-comparing', note: 'Days since 1970-01-01.' },
  { name: 'format(formatter)', category: 'Formatting', params: 'DateTimeFormatter', returns: 'String', doc: '/classes/local-date/examples-and-use-cases', note: 'Formats date as text.' }
]

export const localTimeMethods = [
  { name: 'now()', category: 'Creation', params: 'none | ZoneId | Clock', returns: 'LocalTime', doc: '/classes/local-time/creating-and-getting', note: 'Current wall-clock time.' },
  { name: 'of(h, m [, s [, ns]])', category: 'Creation', params: 'int hour, int minute [, int s [, int ns]]', returns: 'LocalTime', doc: '/classes/local-time/creating-and-getting', note: 'Creates time in 24-hour format.' },
  { name: 'ofSecondOfDay(sec) / ofNanoOfDay(ns)', category: 'Creation', params: 'long', returns: 'LocalTime', doc: '/classes/local-time/creating-and-getting', note: 'Creates time from midnight offset.' },
  { name: 'from(temporal)', category: 'Creation', params: 'TemporalAccessor', returns: 'LocalTime', doc: '/classes/local-time/creating-and-getting', note: 'Extracts LocalTime from another temporal.' },
  { name: 'parse(text [, fmt])', category: 'Parsing', params: 'CharSequence [, DateTimeFormatter]', returns: 'LocalTime', doc: '/classes/local-time/creating-and-getting', note: 'Parses ISO or custom time string.' },
  { name: 'getHour/Minute/Second/Nano()', category: 'Getters', params: 'none', returns: 'int', doc: '/classes/local-time/creating-and-getting', note: 'Extracts time components.' },
  { name: 'withHour/Minute/Second/Nano(v)', category: 'Adjustment', params: 'int value', returns: 'LocalTime', doc: '/classes/local-time/manipulating-and-comparing', note: 'Returns copy with single field updated.' },
  { name: 'truncatedTo(unit)', category: 'Adjustment', params: 'TemporalUnit', returns: 'LocalTime', doc: '/classes/local-time/manipulating-and-comparing', note: 'Zeroes smaller units (Java 8).' },
  { name: 'plusHours/Minutes/Seconds/Nanos(n)', category: 'Arithmetic', params: 'long n', returns: 'LocalTime', doc: '/classes/local-time/manipulating-and-comparing', note: 'Adds time units wrapping around 24h.' },
  { name: 'minusHours/Minutes/Seconds/Nanos(n)', category: 'Arithmetic', params: 'long n', returns: 'LocalTime', doc: '/classes/local-time/manipulating-and-comparing', note: 'Subtracts time units wrapping around 24h.' },
  { name: 'isBefore / isAfter / compareTo', category: 'Comparison', params: 'LocalTime other', returns: 'boolean / int', doc: '/classes/local-time/manipulating-and-comparing', note: 'Orders times within a single day.' },
  { name: 'until(end, unit)', category: 'Difference', params: 'Temporal end, TemporalUnit unit', returns: 'long', doc: '/classes/local-time/manipulating-and-comparing', note: 'Elapsed units between two times.' },
  { name: 'atDate(date)', category: 'Conversion', params: 'LocalDate', returns: 'LocalDateTime', doc: '/classes/local-time/manipulating-and-comparing', note: 'Combines with a LocalDate.' },
  { name: 'toSecondOfDay() / toNanoOfDay()', category: 'Conversion', params: 'none', returns: 'int / long', doc: '/classes/local-time/manipulating-and-comparing', note: 'Total seconds/nanos since midnight.' },
  { name: 'format(formatter)', category: 'Formatting', params: 'DateTimeFormatter', returns: 'String', doc: '/classes/local-time/manipulating-and-comparing', note: 'Formats time as text.' }
]

export const localDateTimeMethods = [
  { name: 'now()', category: 'Creation', params: 'none | ZoneId | Clock', returns: 'LocalDateTime', doc: '/classes/local-date-time/creating-and-converting', note: 'Current date and time without timezone stored.' },
  { name: 'of(date, time)', category: 'Creation', params: 'LocalDate, LocalTime', returns: 'LocalDateTime', doc: '/classes/local-date-time/creating-and-converting', note: 'Combines date and time objects.' },
  { name: 'of(y, m, d, h, min [, s [, ns]])', category: 'Creation', params: 'int / Month fields', returns: 'LocalDateTime', doc: '/classes/local-date-time/creating-and-converting', note: 'Builds directly from numeric fields.' },
  { name: 'ofInstant(instant, zone)', category: 'Creation', params: 'Instant, ZoneId', returns: 'LocalDateTime', doc: '/classes/local-date-time/creating-and-converting', note: 'Converts UTC instant using zone rules (Java 8).' },
  { name: 'ofEpochSecond(sec, ns, offset)', category: 'Creation', params: 'long, int, ZoneOffset', returns: 'LocalDateTime', doc: '/classes/local-date-time/creating-and-converting', note: 'Creates from Unix epoch seconds (Java 8).' },
  { name: 'parse(text [, fmt])', category: 'Parsing', params: 'CharSequence [, DateTimeFormatter]', returns: 'LocalDateTime', doc: '/classes/local-date-time/creating-and-converting', note: 'Parses ISO or custom date-time text.' },
  { name: 'toLocalDate() / toLocalTime()', category: 'Conversion', params: 'none', returns: 'LocalDate / LocalTime', doc: '/classes/local-date-time/creating-and-converting', note: 'Splits back into date or time part.' },
  { name: 'atZone(zone)', category: 'Conversion', params: 'ZoneId', returns: 'ZonedDateTime', doc: '/classes/local-date-time/creating-and-converting', note: 'Attaches timezone to form ZonedDateTime.' },
  { name: 'toInstant(offset) / toEpochSecond(offset)', category: 'Conversion', params: 'ZoneOffset', returns: 'Instant / long', doc: '/classes/local-date-time/creating-and-converting', note: 'Inherited helpers requiring an explicit offset.' },
  { name: 'truncatedTo(unit)', category: 'Adjustment', params: 'TemporalUnit', returns: 'LocalDateTime', doc: '/classes/local-date-time/manipulating-and-comparing', note: 'Truncates time portion down to unit.' },
  { name: 'plus*/minus*(n)', category: 'Arithmetic', params: 'long (years..nanos)', returns: 'LocalDateTime', doc: '/classes/local-date-time/manipulating-and-comparing', note: 'Carries across midnight, month, and year boundaries.' },
  { name: 'isBefore / isAfter / isEqual', category: 'Comparison', params: 'ChronoLocalDateTime<?>', returns: 'boolean', doc: '/classes/local-date-time/manipulating-and-comparing', note: 'Compares local date-time values.' },
  { name: 'until(end, unit)', category: 'Difference', params: 'Temporal, TemporalUnit', returns: 'long', doc: '/classes/local-date-time/manipulating-and-comparing', note: 'Counts full units between two date-times.' },
  { name: 'format(formatter)', category: 'Formatting', params: 'DateTimeFormatter', returns: 'String', doc: '/classes/local-date-time/manipulating-and-comparing', note: 'Formats date-time as text.' }
]

export const dateTimeFormatterMethods = [
  { name: 'ofPattern(pattern [, locale])', category: 'Creation', params: 'String [, Locale]', returns: 'DateTimeFormatter', doc: '/classes/date-time-formatter/custom-patterns', note: 'Builds a formatter from pattern letters.' },
  { name: 'ofLocalizedDate(style)', category: 'Creation', params: 'FormatStyle', returns: 'DateTimeFormatter', doc: '/classes/date-time-formatter/predefined-formatters', note: 'Locale-sensitive date formatter.' },
  { name: 'ofLocalizedTime(style)', category: 'Creation', params: 'FormatStyle', returns: 'DateTimeFormatter', doc: '/classes/date-time-formatter/predefined-formatters', note: 'Locale-sensitive time formatter.' },
  { name: 'ofLocalizedDateTime(dStyle [, tStyle])', category: 'Creation', params: 'FormatStyle [, FormatStyle]', returns: 'DateTimeFormatter', doc: '/classes/date-time-formatter/predefined-formatters', note: 'Locale-sensitive date-time formatter.' },
  { name: 'format(temporal)', category: 'Formatting', params: 'TemporalAccessor', returns: 'String', doc: '/classes/date-time-formatter/predefined-formatters', note: 'Renders a date/time object to String.' },
  { name: 'formatTo(temporal, appendable)', category: 'Formatting', params: 'TemporalAccessor, Appendable', returns: 'void', doc: '/classes/date-time-formatter/predefined-formatters', note: 'Streams output into StringBuilder/Writer.' },
  { name: 'parse(text)', category: 'Parsing', params: 'CharSequence', returns: 'TemporalAccessor', doc: '/classes/date-time-formatter/parsing-and-options', note: 'Parses text into generic TemporalAccessor.' },
  { name: 'parse(text, query)', category: 'Parsing', params: 'CharSequence, TemporalQuery<T>', returns: 'T', doc: '/classes/date-time-formatter/parsing-and-options', note: 'Parses directly into LocalDate::from etc.' },
  { name: 'parseBest(text, queries...)', category: 'Parsing', params: 'CharSequence, TemporalQuery<?>...', returns: 'TemporalAccessor', doc: '/classes/date-time-formatter/parsing-and-options', note: 'Tries multiple target types in order.' },
  { name: 'parseUnresolved(text, pos)', category: 'Parsing', params: 'CharSequence, ParsePosition', returns: 'TemporalAccessor', doc: '/classes/date-time-formatter/parsing-and-options', note: 'Low-level raw field parsing.' },
  { name: 'withLocale(locale)', category: 'Config', params: 'Locale', returns: 'DateTimeFormatter', doc: '/classes/date-time-formatter/parsing-and-options', note: 'Returns copy bound to a Locale.' },
  { name: 'withZone(zone)', category: 'Config', params: 'ZoneId', returns: 'DateTimeFormatter', doc: '/classes/date-time-formatter/parsing-and-options', note: 'Returns copy with overriding timezone.' },
  { name: 'withResolverStyle(style)', category: 'Config', params: 'ResolverStyle', returns: 'DateTimeFormatter', doc: '/classes/date-time-formatter/parsing-and-options', note: 'STRICT, SMART, or LENIENT parsing rules.' },
  { name: 'withResolverFields(fields)', category: 'Config', params: 'TemporalField... | Set<TemporalField>', returns: 'DateTimeFormatter', doc: '/classes/date-time-formatter/parsing-and-options', note: 'Restricts which fields resolve parsed result.' },
  { name: 'withDecimalStyle(style)', category: 'Config', params: 'DecimalStyle', returns: 'DateTimeFormatter', doc: '/classes/date-time-formatter/parsing-and-options', note: 'Customizes localized digits/decimal signs.' },
  { name: 'toFormat([query])', category: 'Interop', params: 'none | TemporalQuery<?>', returns: 'java.text.Format', doc: '/classes/date-time-formatter/parsing-and-options', note: 'Bridges to legacy java.text.Format APIs.' }
]

export const periodMethods = [
  { name: 'of(y, m, d)', category: 'Creation', params: 'int years, int months, int days', returns: 'Period', doc: '/classes/period/overview', note: 'Creates a date-based period.' },
  { name: 'ofYears / ofMonths / ofWeeks / ofDays', category: 'Creation', params: 'int n', returns: 'Period', doc: '/classes/period/overview', note: 'Single-unit factory methods (ofWeeks converts to 7×n days).' },
  { name: 'between(start, end)', category: 'Creation', params: 'LocalDate, LocalDate', returns: 'Period', doc: '/classes/period/overview', note: 'Calendar difference (start inclusive, end exclusive).' },
  { name: 'parse(text)', category: 'Parsing', params: 'CharSequence (PnYnMnD)', returns: 'Period', doc: '/classes/period/overview', note: 'Parses ISO-8601 period strings.' },
  { name: 'getYears / getMonths / getDays()', category: 'Getters', params: 'none', returns: 'int', doc: '/classes/period/methods-and-math', note: 'Reads stored Y/M/D components.' },
  { name: 'isZero() / isNegative()', category: 'State', params: 'none', returns: 'boolean', doc: '/classes/period/methods-and-math', note: 'True if all zero / any component negative.' },
  { name: 'withYears / withMonths / withDays', category: 'Adjustment', params: 'int val', returns: 'Period', doc: '/classes/period/methods-and-math', note: 'Replaces one component.' },
  { name: 'plus* / minus*', category: 'Arithmetic', params: 'TemporalAmount | long', returns: 'Period', doc: '/classes/period/methods-and-math', note: 'Adds or subtracts period units.' },
  { name: 'multipliedBy(scalar) / negated()', category: 'Arithmetic', params: 'int | none', returns: 'Period', doc: '/classes/period/methods-and-math', note: 'Scales or flips signs of all fields.' },
  { name: 'normalized()', category: 'Arithmetic', params: 'none', returns: 'Period', doc: '/classes/period/methods-and-math', note: 'Rolls months into years; leaves days untouched.' },
  { name: 'toTotalMonths()', category: 'Conversion', params: 'none', returns: 'long', doc: '/classes/period/methods-and-math', note: 'years * 12 + months (ignores days).' },
  { name: 'addTo / subtractFrom(temporal)', category: 'Applying', params: 'Temporal', returns: 'Temporal', doc: '/classes/period/methods-and-math', note: 'Applies period to a date or date-time.' }
]

export const durationMethods = [
  { name: 'of(amount, unit)', category: 'Creation', params: 'long, TemporalUnit', returns: 'Duration', doc: '/classes/duration/overview', note: 'Creates duration from exact unit.' },
  { name: 'ofDays/Hours/Minutes/Seconds/Millis/Nanos', category: 'Creation', params: 'long n', returns: 'Duration', doc: '/classes/duration/overview', note: 'Single-unit factories (ofDays uses 24h).' },
  { name: 'between(start, end)', category: 'Creation', params: 'Temporal, Temporal', returns: 'Duration', doc: '/classes/duration/overview', note: 'Exact elapsed time between time-capable temporals.' },
  { name: 'parse(text)', category: 'Parsing', params: 'CharSequence (PTnHnMnS)', returns: 'Duration', doc: '/classes/duration/overview', note: 'Parses ISO-8601 duration strings.' },
  { name: 'getSeconds() / getNano()', category: 'Getters', params: 'none', returns: 'long / int', doc: '/classes/duration/methods-and-math', note: 'Internal seconds and nanosecond adjustment.' },
  { name: 'isZero() / isNegative()', category: 'State', params: 'none', returns: 'boolean', doc: '/classes/duration/methods-and-math', note: 'Checks zero or negative duration.' },
  { name: 'withSeconds / withNanos', category: 'Adjustment', params: 'long / int', returns: 'Duration', doc: '/classes/duration/methods-and-math', note: 'Replaces seconds or nanos.' },
  { name: 'plus* / minus*', category: 'Arithmetic', params: 'Duration | long', returns: 'Duration', doc: '/classes/duration/methods-and-math', note: 'Adds or subtracts exact time units.' },
  { name: 'multipliedBy(n) / dividedBy(long)', category: 'Arithmetic', params: 'long', returns: 'Duration', doc: '/classes/duration/methods-and-math', note: 'Scales duration (dividedBy(Duration) is Java 9+).' },
  { name: 'negated() / abs()', category: 'Arithmetic', params: 'none', returns: 'Duration', doc: '/classes/duration/methods-and-math', note: 'Flips sign or ensures non-negative.' },
  { name: 'toDays/Hours/Minutes/Millis/Nanos()', category: 'Conversion', params: 'none', returns: 'long', doc: '/classes/duration/methods-and-math', note: 'Total whole units (Java 8 only; no *Part()).' },
  { name: 'addTo / subtractFrom(temporal)', category: 'Applying', params: 'Temporal', returns: 'Temporal', doc: '/classes/duration/methods-and-math', note: 'Applies exact elapsed time.' },
  { name: 'compareTo(other)', category: 'Comparison', params: 'Duration', returns: 'int', doc: '/classes/duration/methods-and-math', note: 'Orders durations by exact length.' }
]

export const zoneIdMethods = [
  { name: 'systemDefault()', category: 'Creation', params: 'none', returns: 'ZoneId', doc: '/classes/zoned-date-time/zone-id-overview', note: 'Default JVM timezone.' },
  { name: 'getAvailableZoneIds()', category: 'Discovery', params: 'none', returns: 'Set<String>', doc: '/classes/zoned-date-time/zone-id-overview', note: 'All installed IANA region IDs.' },
  { name: 'of(zoneId [, aliasMap])', category: 'Creation', params: 'String [, Map<String, String>]', returns: 'ZoneId', doc: '/classes/zoned-date-time/zone-id-overview', note: 'Loads IANA zone or offset-based ID.' },
  { name: 'ofOffset(prefix, offset)', category: 'Creation', params: 'String, ZoneOffset', returns: 'ZoneId', doc: '/classes/zoned-date-time/zone-id-overview', note: 'Creates fixed-offset ZoneId (UTC/GMT/UT).' },
  { name: 'from(temporal)', category: 'Creation', params: 'TemporalAccessor', returns: 'ZoneId', doc: '/classes/zoned-date-time/zone-id-overview', note: 'Extracts ZoneId from ZonedDateTime etc.' },
  { name: 'getId()', category: 'Getters', params: 'none', returns: 'String', doc: '/classes/zoned-date-time/zone-id-overview', note: 'Canonical IANA identifier.' },
  { name: 'getDisplayName(style, locale)', category: 'Formatting', params: 'TextStyle, Locale', returns: 'String', doc: '/classes/zoned-date-time/zone-id-overview', note: 'Human-readable timezone name.' },
  { name: 'getRules()', category: 'DST Rules', params: 'none', returns: 'ZoneRules', doc: '/classes/zoned-date-time/zone-id-overview', note: 'Exposes DST transition and offset rules.' },
  { name: 'normalized()', category: 'Conversion', params: 'none', returns: 'ZoneId', doc: '/classes/zoned-date-time/zone-id-overview', note: 'Simplifies fixed-offset ID to ZoneOffset.' }
]

export const zonedDateTimeMethods = [
  { name: 'now([zone | clock])', category: 'Creation', params: 'none | ZoneId | Clock', returns: 'ZonedDateTime', doc: '/classes/zoned-date-time/zoned-date-time-overview', note: 'Current instant in default or given zone.' },
  { name: 'of(ldt, zone) / of(date, time, zone)', category: 'Creation', params: 'LocalDateTime | LocalDate, LocalTime, ZoneId', returns: 'ZonedDateTime', doc: '/classes/zoned-date-time/zoned-date-time-overview', note: 'Combines local value with zone rules.' },
  { name: 'ofInstant(instant, zone)', category: 'Creation', params: 'Instant, ZoneId', returns: 'ZonedDateTime', doc: '/classes/zoned-date-time/zoned-date-time-overview', note: 'Projects UTC instant into a timezone.' },
  { name: 'ofLocal(ldt, zone, preferred)', category: 'Creation', params: 'LocalDateTime, ZoneId, ZoneOffset', returns: 'ZonedDateTime', doc: '/classes/zoned-date-time/conversions-and-dst', note: 'Resolves DST overlap using preferred offset.' },
  { name: 'ofStrict(ldt, offset, zone)', category: 'Creation', params: 'LocalDateTime, ZoneOffset, ZoneId', returns: 'ZonedDateTime', doc: '/classes/zoned-date-time/conversions-and-dst', note: 'Throws if offset is invalid for DST rules.' },
  { name: 'parse(text [, fmt])', category: 'Parsing', params: 'CharSequence [, DateTimeFormatter]', returns: 'ZonedDateTime', doc: '/classes/zoned-date-time/zoned-date-time-overview', note: 'Parses zoned ISO-8601 or custom text.' },
  { name: 'getZone() / getOffset()', category: 'Getters', params: 'none', returns: 'ZoneId / ZoneOffset', doc: '/classes/zoned-date-time/zoned-date-time-overview', note: 'Zone identifier and active UTC offset.' },
  { name: 'toLocalDateTime/Date/Time()', category: 'Conversion', params: 'none', returns: 'Local*', doc: '/classes/zoned-date-time/zoned-date-time-overview', note: 'Drops timezone info.' },
  { name: 'toInstant() / toEpochSecond()', category: 'Conversion', params: 'none', returns: 'Instant / long', doc: '/classes/zoned-date-time/zoned-date-time-overview', note: 'UTC timeline representation.' },
  { name: 'withZoneSameInstant(zone)', category: 'TZ Conversion', params: 'ZoneId', returns: 'ZonedDateTime', doc: '/classes/zoned-date-time/conversions-and-dst', note: 'Same moment on Earth, converted wall clock.' },
  { name: 'withZoneSameLocal(zone)', category: 'TZ Conversion', params: 'ZoneId', returns: 'ZonedDateTime', doc: '/classes/zoned-date-time/conversions-and-dst', note: 'Same wall-clock text, different instant.' },
  { name: 'withEarlier/LaterOffsetAtOverlap()', category: 'DST Rules', params: 'none', returns: 'ZonedDateTime', doc: '/classes/zoned-date-time/conversions-and-dst', note: 'Picks first or second occurrence in fall-back.' },
  { name: 'withFixedOffsetZone()', category: 'TZ Conversion', params: 'none', returns: 'ZonedDateTime', doc: '/classes/zoned-date-time/conversions-and-dst', note: 'Freezes offset so DST rules stop applying.' },
  { name: 'plus*/minus*(n) / truncatedTo(u)', category: 'Arithmetic', params: 'long | TemporalAmount | TemporalUnit', returns: 'ZonedDateTime', doc: '/classes/zoned-date-time/conversions-and-dst', note: 'DST-aware calendar vs exact duration math.' },
  { name: 'isBefore / isAfter / isEqual', category: 'Comparison', params: 'ChronoZonedDateTime<?>', returns: 'boolean', doc: '/classes/zoned-date-time/zoned-date-time-overview', note: 'Compares by UTC instant across zones.' },
  { name: 'format(formatter)', category: 'Formatting', params: 'DateTimeFormatter', returns: 'String', doc: '/classes/zoned-date-time/zoned-date-time-overview', note: 'Formats zoned value including zone/offset.' }
]

export const allMethodGroups = [
  { id: 'LocalDate', pkg: 'java.time', methods: localDateMethods },
  { id: 'LocalTime', pkg: 'java.time', methods: localTimeMethods },
  { id: 'LocalDateTime', pkg: 'java.time', methods: localDateTimeMethods },
  { id: 'DateTimeFormatter', pkg: 'java.time.format', methods: dateTimeFormatterMethods },
  { id: 'Period', pkg: 'java.time', methods: periodMethods },
  { id: 'Duration', pkg: 'java.time', methods: durationMethods },
  { id: 'ZoneId', pkg: 'java.time', methods: zoneIdMethods },
  { id: 'ZonedDateTime', pkg: 'java.time', methods: zonedDateTimeMethods }
]
