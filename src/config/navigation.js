export const headerNav = [
  { label: 'Guide', to: '/guide/introduction', match: '/guide' },
  { label: 'API Modules', to: '/classes/local-date/overview', match: '/classes' },
  { label: 'Use Cases', to: '/use-cases', match: '/use-cases' },
  { label: 'Playgrounds', to: '/playgrounds', match: '/playgrounds' },
  { label: 'Cheat Sheet', to: '/reference/method-cheat-sheet', match: '/reference' }
]

export const sidebarGroups = [
  {
    id: 'guide',
    title: 'Guide',
    collapsible: true,
    items: [
      { title: 'Introduction', to: '/guide/introduction' },
      { title: 'Getting Started', to: '/guide/getting-started' },
      { title: 'Choosing the Right Class', to: '/guide/choosing-the-right-class' },
      { title: 'Java 8 Scope & Compatibility', to: '/guide/java8-vs-later-notes' }
    ]
  },
  {
    id: 'local-date',
    title: '1. LocalDate',
    badge: 'Date',
    collapsible: true,
    items: [
      { title: 'Overview & Why It Exists', to: '/classes/local-date/overview' },
      { title: 'Creating & Getting Fields', to: '/classes/local-date/creating-and-getting' },
      { title: 'Manipulating & Comparing', to: '/classes/local-date/manipulating-and-comparing' },
      { title: 'Practical Examples', to: '/classes/local-date/examples-and-use-cases' },
      { title: 'Mistakes & Interviews', to: '/classes/local-date/mistakes-and-interviews' }
    ]
  },
  {
    id: 'local-time',
    title: '2. LocalTime',
    badge: 'Time',
    collapsible: true,
    items: [
      { title: 'Overview & Constants', to: '/classes/local-time/overview' },
      { title: 'Creating & Getting Fields', to: '/classes/local-time/creating-and-getting' },
      { title: 'Manipulating & Comparing', to: '/classes/local-time/manipulating-and-comparing' },
      { title: 'Mistakes & Interviews', to: '/classes/local-time/mistakes-and-interviews' }
    ]
  },
  {
    id: 'local-date-time',
    title: '3. LocalDateTime',
    badge: 'DateTime',
    collapsible: true,
    items: [
      { title: 'Overview & Mental Model', to: '/classes/local-date-time/overview' },
      { title: 'Creating & Converting', to: '/classes/local-date-time/creating-and-converting' },
      { title: 'Manipulating & Comparing', to: '/classes/local-date-time/manipulating-and-comparing' },
      { title: 'Mistakes & Interviews', to: '/classes/local-date-time/mistakes-and-interviews' }
    ]
  },
  {
    id: 'date-time-formatter',
    title: '4. DateTimeFormatter',
    badge: 'Format',
    collapsible: true,
    items: [
      { title: 'Overview & Thread Safety', to: '/classes/date-time-formatter/overview' },
      { title: 'Predefined Formatters', to: '/classes/date-time-formatter/predefined-formatters' },
      { title: 'Custom Patterns', to: '/classes/date-time-formatter/custom-patterns' },
      { title: 'Parsing & Configuration', to: '/classes/date-time-formatter/parsing-and-options' },
      { title: 'Mistakes & Interviews', to: '/classes/date-time-formatter/mistakes-and-interviews' }
    ]
  },
  {
    id: 'period',
    title: '5. Period',
    badge: 'Y-M-D',
    collapsible: true,
    items: [
      { title: 'Overview & Creation', to: '/classes/period/overview' },
      { title: 'Methods, Math & Normalization', to: '/classes/period/methods-and-math' },
      { title: 'Mistakes & Interviews', to: '/classes/period/mistakes-and-interviews' }
    ]
  },
  {
    id: 'duration',
    title: '6. Duration',
    badge: 'H-M-S',
    collapsible: true,
    items: [
      { title: 'Overview & Creation', to: '/classes/duration/overview' },
      { title: 'Methods, Math & Conversions', to: '/classes/duration/methods-and-math' },
      { title: 'Mistakes & Interviews', to: '/classes/duration/mistakes-and-interviews' }
    ]
  },
  {
    id: 'zoned-date-time',
    title: '7. ZoneId & ZonedDateTime',
    badge: 'TZ',
    collapsible: true,
    items: [
      { title: 'ZoneId Overview', to: '/classes/zoned-date-time/zone-id-overview' },
      { title: 'ZonedDateTime Overview', to: '/classes/zoned-date-time/zoned-date-time-overview' },
      { title: 'Conversions & DST Rules', to: '/classes/zoned-date-time/conversions-and-dst' },
      { title: 'Mistakes & Interviews', to: '/classes/zoned-date-time/mistakes-and-interviews' }
    ]
  },
  {
    id: 'use-cases',
    title: 'Real-World Use Cases',
    collapsible: true,
    items: [
      { title: 'All 13 Use Cases Hub', to: '/use-cases' },
      { title: 'Age & Experience', to: '/use-cases/age-and-experience' },
      { title: 'Calendar & Deadlines', to: '/use-cases/calendar-and-deadlines' },
      { title: 'Parsing & Formatting', to: '/use-cases/parsing-and-formatting' },
      { title: 'Elapsed Time & Durations', to: '/use-cases/elapsed-time-and-durations' },
      { title: 'Time Zones & Scheduling', to: '/use-cases/timezones-and-scheduling' }
    ]
  },
  {
    id: 'playgrounds',
    title: 'Interactive Playgrounds',
    collapsible: true,
    items: [
      { title: 'All Playgrounds', to: '/playgrounds' },
      { title: 'Date Formatter', to: '/playgrounds/date-formatter' },
      { title: 'Date Difference Calculator', to: '/playgrounds/date-difference' },
      { title: 'Age Calculator', to: '/playgrounds/age-calculator' },
      { title: 'Time Calculator', to: '/playgrounds/time-calculator' },
      { title: 'Timezone Converter', to: '/playgrounds/timezone-converter' },
      { title: 'Duration Calculator', to: '/playgrounds/duration-calculator' },
      { title: 'Date Manipulation', to: '/playgrounds/date-manipulation' }
    ]
  },
  {
    id: 'reference',
    title: 'Quick Reference',
    collapsible: true,
    items: [
      { title: 'Method Cheat Sheet', to: '/reference/method-cheat-sheet' },
      { title: 'Pattern Letters Guide', to: '/reference/pattern-letters' },
      { title: 'Interview Questions Bank', to: '/reference/interview-questions' }
    ]
  }
]

// Flat list for Previous / Next pagination across doc pages
export const flatDocPages = sidebarGroups
  .filter((g) => g.id !== 'playgrounds')
  .flatMap((g) => g.items.map((item) => ({ ...item, group: g.title })))

export function getPrevNext(path) {
  const idx = flatDocPages.findIndex((p) => p.to === path)
  if (idx === -1) return { prev: null, next: null }
  return {
    prev: idx > 0 ? flatDocPages[idx - 1] : null,
    next: idx < flatDocPages.length - 1 ? flatDocPages[idx + 1] : null
  }
}

export const moduleCards = [
  {
    id: 'local-date',
    name: 'LocalDate',
    pkg: 'java.time',
    tag: 'Date Only',
    summary: 'Calendar date (year, month, day) with no time-of-day or timezone.',
    example: 'LocalDate.of(2025, 3, 15)',
    to: '/classes/local-date/overview'
  },
  {
    id: 'local-time',
    name: 'LocalTime',
    pkg: 'java.time',
    tag: 'Time Only',
    summary: 'Wall-clock time (hour, minute, second, nano) with no date or timezone.',
    example: 'LocalTime.of(14, 30, 0)',
    to: '/classes/local-time/overview'
  },
  {
    id: 'local-date-time',
    name: 'LocalDateTime',
    pkg: 'java.time',
    tag: 'Date + Time',
    summary: 'Combines LocalDate and LocalTime without timezone rules or DST awareness.',
    example: 'LocalDateTime.of(date, time)',
    to: '/classes/local-date-time/overview'
  },
  {
    id: 'date-time-formatter',
    name: 'DateTimeFormatter',
    pkg: 'java.time.format',
    tag: 'Format / Parse',
    summary: 'Immutable, thread-safe replacement for SimpleDateFormat with ISO and custom patterns.',
    example: 'DateTimeFormatter.ofPattern("dd/MM/yyyy")',
    to: '/classes/date-time-formatter/overview'
  },
  {
    id: 'period',
    name: 'Period',
    pkg: 'java.time',
    tag: 'Y / M / D',
    summary: 'Date-based amount expressed in years, months, and days for calendar arithmetic.',
    example: 'Period.between(dob, today)',
    to: '/classes/period/overview'
  },
  {
    id: 'duration',
    name: 'Duration',
    pkg: 'java.time',
    tag: 'Exact Time',
    summary: 'Time-based amount in seconds and nanoseconds for timestamps and intervals.',
    example: 'Duration.between(start, end)',
    to: '/classes/duration/overview'
  },
  {
    id: 'zoned-date-time',
    name: 'ZoneId & ZonedDateTime',
    pkg: 'java.time',
    tag: 'Time Zones',
    summary: 'Full IANA timezone and Daylight Saving Time-aware date-time representation.',
    example: 'ZonedDateTime.now(ZoneId.of("UTC"))',
    to: '/classes/zoned-date-time/zone-id-overview'
  }
]

export const playgroundCards = [
  {
    id: 'date-formatter',
    title: 'Date Formatter',
    description: 'Experiment with Java 8 DateTimeFormatter patterns and locales live.',
    badge: 'DateTimeFormatter',
    to: '/playgrounds/date-formatter'
  },
  {
    id: 'date-difference',
    title: 'Date Difference Calculator',
    description: 'Compute calendar difference (Y/M/D), total days, and working days.',
    badge: 'Period / LocalDate',
    to: '/playgrounds/date-difference'
  },
  {
    id: 'age-calculator',
    title: 'Age Calculator',
    description: 'Calculate exact age from date of birth with leap-year and next-birthday info.',
    badge: 'LocalDate / Period',
    to: '/playgrounds/age-calculator'
  },
  {
    id: 'time-calculator',
    title: 'Time Calculator',
    description: 'Add or subtract hours, minutes, and seconds with midnight wrap-around alerts.',
    badge: 'LocalTime',
    to: '/playgrounds/time-calculator'
  },
  {
    id: 'timezone-converter',
    title: 'Timezone Converter',
    description: 'Convert between IANA time zones using same instant or same local wall-clock.',
    badge: 'ZoneId / ZonedDateTime',
    to: '/playgrounds/timezone-converter'
  },
  {
    id: 'duration-calculator',
    title: 'Duration Calculator',
    description: 'Calculate elapsed time and Java 8-safe H:M:S breakdown between two timestamps.',
    badge: 'Duration',
    to: '/playgrounds/duration-calculator'
  },
  {
    id: 'date-manipulation',
    title: 'Date Manipulation Playground',
    description: 'Build an immutable method chain (plus, minus, with) and compare against a target.',
    badge: 'Method Chaining',
    to: '/playgrounds/date-manipulation'
  }
]
