# Project Plan: Java 8 Date & Time Documentation Website

> **Phase:** Planning Only (No application code has been written yet.)
> **Scope:** Strictly limited to the 7 requested Java 8 `java.time` modules: `LocalDate`, `LocalTime`, `LocalDateTime`, `DateTimeFormatter`, `Period`, `Duration`, and `ZoneId` & `ZonedDateTime`.
> **Target Compatibility:** Java 8 (`JDK 8`) only — no Java 9+ APIs or Java 17+ syntax.

---

## 1. Executive Summary & Architectural Overview

This project delivers a fast, static, Vue.js-docs-inspired developer documentation website and interactive playground for mastering the core Java 8 Date & Time API (`java.time`).

### Core Architectural Principles
1. **Static-First, Zero Backend:** Compiled to static assets via Vite; deployable to GitHub Pages, Netlify, Vercel, or any static host.
2. **Markdown-as-Content with Vue Integration:** Documentation pages are authored in Markdown with YAML frontmatter, compiled into Vue-compatible views at build time so every page gets automatic anchor links, right-sidebar TOC metadata, syntax-highlighted Java code blocks, copy-to-clipboard buttons, and embedded callouts or playground links.
3. **Strict Scope & Java 8 Fidelity:** Only the 7 target modules are documented. Supporting JDK 8 types (`Month`, `DayOfWeek`, `ChronoUnit`, `TemporalAdjusters`, `FormatStyle`, `ResolverStyle`, `ZoneOffset`, `Instant`, `Clock`, `Locale`) are referenced strictly in passing where a method signature requires them — never expanded into standalone API reference modules.
4. **Honest Interactivity:** Interactive playgrounds run client-side JavaScript (using `Intl.DateTimeFormat` and pure, deterministic date/time utilities) while dynamically generating copy-ready Java 8 reference code. Every tool displays a persistent, unambiguous badge distinguishing browser-side JS calculations from real JVM execution.

### High-Level Architecture

```mermaid
flowchart TD
    MD["Markdown Docs\n(src/content/**/*.md)"] --> Pipeline["Build-Time Content Pipeline\n(markdown-it + Shiki + TOC/Frontmatter)"]
    Data["Structured Metadata\n(nav.js, methodIndex.js)"] --> App
    Pipeline --> Pages["Rendered Doc Views\n+ Extracted Headings"]
    Pipeline --> SearchIdx["Generated Search Index\n(src/generated/search-index.json)"]
    Pages --> App["Vue 3 App\n(Composition API + Vue Router 4)"]
    SearchIdx --> Search["Instant Search Modal\n(MiniSearch / Fuse.js)"]
    Search --> App
    Tools["7 Interactive Playgrounds\n(src/components/playgrounds/*)"] --> Utils["Pure JS Date/Time Engine\n(src/utils/dateEngine.js)"]
    Tools --> CodeGen["Java 8 Snippet Generator\n(src/utils/javaCodeGen.js)"]
    Tools --> App
    Theme["Theme Composable\n(light/dark + CSS vars)"] --> App
```

---

## 2. Vue.js Application Setup & Recommended Packages

### Technology Stack
| Concern | Choice | Rationale |
|---|---|---|
| Framework | **Vue 3** (`<script setup>`, Composition API) | Requested stack; clean composable architecture. |
| Build Tool | **Vite** | Instant HMR, fast static build, easy custom content plugins. |
| Language | **JavaScript (ES2022)** | Matches requirement (no TypeScript unless requested later). |
| Routing | **Vue Router 4** (`createWebHistory`) | Clean URLs, hash-anchor scrolling, lazy-loaded route chunks. |
| Styling | **Vanilla CSS3 + CSS Custom Properties** | Zero framework lock-in, crisp Vue/VitePress-like aesthetic, trivial light/dark token switching. |
| Markdown Pipeline | **Custom Vite plugin** using `markdown-it`, `gray-matter`, `markdown-it-anchor`, `markdown-it-container` (or `unplugin-vue-markdown`) | Compiles `.md` to renderable HTML + exports `{ frontmatter, toc, plainText }` cleanly with custom containers (`::: tip`, `::: warning`, `::: mistake`, `::: interview`, `::: output`). |
| Java Syntax Highlighting | **Shiki** (build-time dual theme: `github-light` / `github-dark`) | VS Code-grade Java highlighting, zero runtime highlighter JS cost, CSS-variable theme switching. |
| Client-Side Search | **MiniSearch** (or **Fuse.js**) | Lightweight, zero-backend, fuzzy + prefix matching across page titles, headings, method names, and body excerpts. |
| Icons | **lucide-vue-next** | Crisp, consistent monoline icons matching modern developer docs. |
| Code Copy & UX | Native `navigator.clipboard` API with fallback | Zero extra dependency. |
| Testing (recommended) | **Vitest** + `@vue/test-utils` | Verifies playground math edge cases (leap years, DST, month-end, negative periods) and search indexing. |

### Key Architectural Choices for Markdown & Java Highlighting
- **Why build-time Shiki over runtime Prism/highlight.js?** Zero main-thread parsing cost on page navigation, accurate Java 8 syntax tokens, and seamless light/dark switching via CSS variables.
- **Dynamic code inside Interactive Playgrounds:** Since generated Java 8 snippets change dynamically as users adjust controls, a tiny lightweight token-highlighter utility (`src/utils/highlightJavaLite.js`, ~40 lines regex tokenizer for Java keywords/strings/comments/numbers/types) or `highlight.js/lib/languages/java` can highlight dynamic snippets instantaneously without bundling Shiki's full WASM engine in the browser.
- **Custom Markdown Containers:**
  - `::: tip` — Best practice / pro tip
  - `::: warning` — Pitfall or Java 8 vs. Java 9+ version alert
  - `::: mistake` — Common beginner mistake ("Avoid" vs. "Prefer")
  - `::: output` — Styled terminal-like Expected Output block paired directly below a Java snippet
  - `::: interview` — Collapsible Q&A block for interview preparation
  - `::: playground-link` — Styled CTA button jumping directly to the relevant interactive tool
- **Enhanced Code Blocks:** Every fenced `java` code block automatically renders a header bar showing filename/label (e.g., ` ```java [AgeExample.java] `), `Java 8` badge, optional line highlights, and a **Copy** button with `"Copied!"` feedback.

---

## 3. Proposed Folder Structure

```text
docwebsite/
├── index.html                        # Root HTML, fonts, anti-FOUC theme script
├── package.json
├── vite.config.js                    # Vue plugin + Markdown/TOC/Search Vite plugin
├── public/
│   ├── favicon.svg                   # Clean clock/calendar geometric logo mark
│   └── _redirects                    # Optional SPA fallback template for static hosts
├── plugins/
│   └── vite-plugin-docs.js           # Compiles .md -> HTML + frontmatter + TOC + search index
├── scripts/
│   └── verify-java-examples.mjs      # Optional QA script: extracts fenced Java snippets & compiles/checks (if JDK available)
├── src/
│   ├── main.js                       # App bootstrap, router registration
│   ├── App.vue                       # Root shell: router-view + global SearchModal + toast
│   ├── styles/
│   │   ├── tokens.css                # Design tokens (light & dark CSS variables, spacing, radii)
│   │   ├── reset.css                 # Minimal CSS reset
│   │   ├── base.css                  # Typography, links, scrollbars, focus rings
│   │   ├── markdown.css              # Docs prose, tables, code blocks, custom containers
│   │   └── responsive.css            # Mobile/tablet breakpoints & drawer transitions
│   ├── router/
│   │   └── index.js                  # Vue Router routes, lazy imports, hash scrollBehavior
│   ├── config/
│   │   ├── navigation.js             # Header links, left sidebar tree, prev/next ordering
│   │   └── siteConfig.js             # Project title, version label ("Java 8"), disclaimers
│   ├── composables/
│   │   ├── useTheme.js               # Light/dark/system state + localStorage persistence
│   │   ├── useSidebar.js             # Mobile left-drawer & collapsible group state
│   │   ├── useTocSpy.js              # IntersectionObserver for active right-sidebar heading
│   │   ├── useSearch.js              # Ctrl/Cmd+K shortcut, MiniSearch query & ranking
│   │   └── useCopyCode.js            # Clipboard copy with visual state & error fallback
│   ├── data/
│   │   ├── methods/                  # Structured method reference catalogs (JSON/JS)
│   │   │   ├── localDate.js
│   │   │   ├── localTime.js
│   │   │   ├── localDateTime.js
│   │   │   ├── dateTimeFormatter.js
│   │   │   ├── period.js
│   │   │   ├── duration.js
│   │   │   └── zonedDateTime.js
│   │   └── timezones.js              # Curated popular IANA ZoneIds + Intl fallback list
│   ├── utils/
│   │   ├── dateEngine.js             # Pure JS date/time/period/duration/timezone calculations
│   │   ├── workingDays.js            # Business-day math (weekends + optional custom holidays)
│   │   ├── javaPatternPreview.js     # Safe Java DateTimeFormatter pattern simulation + unsupported-token hints
│   │   ├── javaCodeGen.js            # Generates exact Java 8 code snippets from playground state
│   │   └── highlightJavaLite.js      # Lightweight runtime highlighter for dynamic playground snippets
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AppHeader.vue         # Logo, nav links, search trigger, theme toggle, mobile menu
│   │   │   ├── LeftSidebar.vue       # Collapsible section tree, active highlights, filter input
│   │   │   ├── RightToc.vue          # Auto-generated "On this page" outline + scroll spy
│   │   │   ├── DocFooterNav.vue      # Previous / Next page pagination cards
│   │   │   └── AppFooter.vue         # Minimal docs footer + Java 8 scope notice
│   │   ├── docs/
│   │   │   ├── DocRenderer.vue       # Renders compiled Markdown + wires copy buttons & accordions
│   │   │   ├── MethodSignatureTable.vue # Filterable method summary table (method, params, return, notes)
│   │   │   ├── ClassCheatSheet.vue   # Compact quick-reference card at bottom of class pages
│   │   │   ├── ComparisonMatrix.vue  # Interactive "Which class should I use?" matrix
│   │   │   └── Java8Badge.vue        # Consistent badge for Java 8 compatibility / version warnings
│   │   ├── search/
│   │   │   └── SearchModal.vue       # Ctrl/Cmd+K modal with grouped results & keyboard nav
│   │   └── playgrounds/
│   │       ├── PlaygroundShell.vue   # Shared layout: DisclaimerBanner + Controls + Result + Java 8 Snippet
│   │       ├── JsSimulationNotice.vue # Prominent disclaimer: JS calculation != JVM execution
│   │       ├── DateFormatterTool.vue
│   │       ├── DateDifferenceTool.vue
│   │       ├── AgeCalculatorTool.vue
│   │       ├── TimeCalculatorTool.vue
│   │       ├── TimezoneConverterTool.vue
│   │       ├── DurationCalculatorTool.vue
│   │       └── DateManipulationTool.vue
│   ├── views/
│   │   ├── HomeView.vue              # Landing page: hero, 7-module grid, quick-start, playground preview
│   │   ├── DocView.vue               # 3-column docs layout wrapping DocRenderer + sidebars
│   │   ├── PlaygroundsIndexView.vue  # Overview cards for all 7 interactive tools
│   │   ├── PlaygroundView.vue        # Individual tool view (with docs-style sidebar & quick link back)
│   │   └── NotFoundView.vue          # Helpful 404 with search prompt & core module links
│   └── content/
│       ├── guide/
│       │   ├── introduction.md
│       │   ├── getting-started.md
│       │   ├── choosing-the-right-class.md
│       │   └── java8-vs-later-notes.md
│       ├── classes/
│       │   ├── local-date/           # Modular multi-page sections per class
│       │   │   ├── overview.md
│       │   │   ├── creating-and-getting.md
│       │   │   ├── manipulating-and-comparing.md
│       │   │   ├── examples-and-use-cases.md
│       │   │   └── mistakes-and-interviews.md
│       │   ├── local-time/
│       │   │   ├── overview.md
│       │   │   ├── creating-and-getting.md
│       │   │   ├── manipulating-and-comparing.md
│       │   │   └── mistakes-and-interviews.md
│       │   ├── local-date-time/
│       │   │   ├── overview.md
│       │   │   ├── creating-and-converting.md
│       │   │   ├── manipulating-and-comparing.md
│       │   │   └── mistakes-and-interviews.md
│       │   ├── date-time-formatter/
│       │   │   ├── overview.md
│       │   │   ├── predefined-formatters.md
│       │   │   ├── custom-patterns.md
│       │   │   ├── parsing-and-options.md
│       │   │   └── mistakes-and-interviews.md
│       │   ├── period/
│       │   │   ├── overview.md
│       │   │   ├── methods-and-math.md
│       │   │   └── mistakes-and-interviews.md
│       │   ├── duration/
│       │   │   ├── overview.md
│       │   │   ├── methods-and-math.md
│       │   │   └── mistakes-and-interviews.md
│       │   └── zoned-date-time/
│       │       ├── zone-id-overview.md
│       │       ├── zoned-date-time-overview.md
│       │       ├── conversions-and-dst.md
│       │       └── mistakes-and-interviews.md
│       ├── use-cases/
│       │   ├── overview.md
│       │   ├── age-and-experience.md
│       │   ├── calendar-and-deadlines.md
│       │   ├── parsing-and-formatting.md
│       │   ├── elapsed-time-and-durations.md
│       │   └── timezones-and-scheduling.md
│       └── reference/
│           ├── method-cheat-sheet.md
│           ├── pattern-letters.md
│           └── interview-questions.md
└── tests/
    ├── unit/
    │   ├── dateEngine.test.js
    │   ├── workingDays.test.js
    │   ├── javaPatternPreview.test.js
    │   └── javaCodeGen.test.js
    └── components/
        └── playgrounds.test.js
```

> **Design Decision — Multi-page Class Modules vs. One Giant Page:** Splitting each of the 7 classes into 3–5 focused pages (overview, creation/getters, manipulation/comparison, mistakes/interviews) keeps each page scannable (~5–8 minutes read), mirrors Vue.js official documentation ergonomics, gives crisp right-sidebar TOCs, and provides deep left-sidebar links directly to subtopics.

---

## 4. Website Layout, Navigation & Responsive Design

### Desktop 3-Column Documentation Layout (`>= 1280px`)
- **Top Header (sticky, `60px` height):**
  - Left: Geometric logo + `Java 8 DateTime Docs` + subtle `JDK 8` pill badge.
  - Center/Right Nav: `Guide` · `API Modules` · `Use Cases` · `Playgrounds` · `Cheat Sheet`
  - Utility Controls: Search button (`Search docs... Ctrl K`), Theme toggle (`Light / Dark`).
- **Left Sidebar (sticky, `272px` width):**
  - Quick filter box (optional mini-filter for jumping to a method/topic inside sidebar).
  - Collapsible groups:
    1. Introduction & Getting Started
    2. All 7 Class/Module sections with nested subtopics (and direct method-group anchors)
    3. Real-World Use Cases
    4. Quick Reference & Interview Prep
    5. Playgrounds (links)
  - Active page highlighted with accent bar; parent group auto-expands.
- **Main Content (centered, max-width `760px` reading column):**
  - Breadcrumbs (`Classes / LocalDate / Manipulating & Comparing`).
  - Page title, concise summary, estimated read time, `Java 8 Compatible` tag.
  - Rich prose, syntax tables, runnable Java 8 code blocks + Expected Output blocks, line-by-line explanations, `::: mistake` / `::: tip` / `::: interview` blocks.
  - Footer pagination cards (`← Previous` / `Next →`).
- **Right Sidebar (sticky, `232px` width):**
  - `"On this page"` automatically generated from `<h2>` and `<h3>` headings.
  - Active section indicator tracked via `IntersectionObserver`.
  - Subtle `"Open related playground"` shortcut card when applicable.

### Responsive Breakpoints
| Breakpoint | Layout Behavior |
|---|---|
| `>= 1280px` | Full 3-column layout (Left Sidebar + Main + Right TOC). |
| `1024px – 1279px` | 2-column layout (Left Sidebar + Main); Right TOC moves into a collapsible `"On this page"` bar at top of content. |
| `<= 1023px` | Single-column Main content; compact sticky sub-bar provides **Menu** (slide-over left drawer) and **On this page** (dropdown outline). Header collapses text links into drawer; search icon & theme toggle remain visible. |
| `<= 640px` | Tight horizontal padding, horizontally scrollable code blocks and method tables, stacked playground controls/outputs. |

---

## 5. Website Sitemap & Routing Structure

| Route | Title | Purpose |
|---|---|---|
| `/` | Home | Hero overview, 7-module cards, "Why `java.time`?", playground teaser, quick-start CTA. |
| `/guide/introduction` | Introduction | Why Java 8 replaced `Date`/`Calendar`/`SimpleDateFormat`; immutability & thread-safety; strict scope. |
| `/guide/getting-started` | Getting Started | Package imports, Java 8 setup, first runnable example, mental model (human time vs. machine time). |
| `/guide/choosing-the-right-class` | Choosing the Right Class | Decision flowchart & interactive matrix across the 7 classes. |
| `/guide/java8-vs-later-notes` | Java 8 Scope & Compatibility | Explicit list of Java 9+ APIs intentionally excluded from examples. |
| `/classes/local-date/*` | `LocalDate` | 5 subpages: `overview`, `creating-and-getting`, `manipulating-and-comparing`, `examples-and-use-cases`, `mistakes-and-interviews`. |
| `/classes/local-time/*` | `LocalTime` | 4 subpages: `overview`, `creating-and-getting`, `manipulating-and-comparing`, `mistakes-and-interviews`. |
| `/classes/local-date-time/*` | `LocalDateTime` | 4 subpages: `overview`, `creating-and-converting`, `manipulating-and-comparing`, `mistakes-and-interviews`. |
| `/classes/date-time-formatter/*` | `DateTimeFormatter` | 5 subpages: `overview`, `predefined-formatters`, `custom-patterns`, `parsing-and-options`, `mistakes-and-interviews`. |
| `/classes/period/*` | `Period` | 3 subpages: `overview`, `methods-and-math`, `mistakes-and-interviews`. |
| `/classes/duration/*` | `Duration` | 3 subpages: `overview`, `methods-and-math`, `mistakes-and-interviews`. |
| `/classes/zoned-date-time/*` | `ZoneId` & `ZonedDateTime` | 4 subpages: `zone-id-overview`, `zoned-date-time-overview`, `conversions-and-dst`, `mistakes-and-interviews`. |
| `/use-cases` | Use Cases Hub | Overview of all 13 real-world recipes with class tags & difficulty level. |
| `/use-cases/age-and-experience` | Age & Experience | Age from DOB, employee tenure/experience. |
| `/use-cases/calendar-and-deadlines` | Calendar & Deadlines | Add/subtract units, first/last day of month, countdown to deadline, working days. |
| `/use-cases/parsing-and-formatting` | Parsing & Formatting | Parse strings, format into multiple patterns, handle locale & invalid dates. |
| `/use-cases/elapsed-time-and-durations` | Elapsed Time & Durations | Duration between timestamps, time elapsed since an event, Java 8 breakdown math. |
| `/use-cases/timezones-and-scheduling` | Time Zones & Scheduling | Convert across zones, schedule global events safely around DST. |
| `/playgrounds` | Interactive Playgrounds | Hub cards for all 7 tools + JS-vs-Java notice. |
| `/playgrounds/date-formatter` | Date Formatter | Pattern experimentation tool. |
| `/playgrounds/date-difference` | Date Difference Calculator | Date-to-date difference & working days tool. |
| `/playgrounds/age-calculator` | Age Calculator | Age from DOB + next birthday countdown. |
| `/playgrounds/time-calculator` | Time Calculator | Add/subtract hours, minutes, seconds. |
| `/playgrounds/timezone-converter` | Timezone Converter | Cross-zone conversion & meeting planner. |
| `/playgrounds/duration-calculator` | Duration Calculator | Elapsed time between two date-time values. |
| `/playgrounds/date-manipulation` | Date Manipulation Playground | Interactive chaining sandbox (plus/minus/with/compare). |
| `/reference/method-cheat-sheet` | Method Cheat Sheet | Searchable, filterable table of all covered methods across the 7 modules. |
| `/reference/pattern-letters` | Pattern Letters Guide | Complete Java 8 `DateTimeFormatter` symbol table & examples. |
| `/reference/interview-questions` | Interview Questions | Consolidated Q&A bank organized by class & difficulty. |

Total: **~39 content pages + 7 interactive playgrounds + Home/Hub/404 views**.

---

## 6. Detailed Documentation Content Outline & Standard Template

Every class/module follows a consistent **10-part pedagogical structure**:
1. **What It Is & Why It Exists** (including contrast with legacy `java.util.Date`/`Calendar`/`SimpleDateFormat` where helpful).
2. **When to Use It (and When NOT To)** — crisp decision cues.
3. **Immutability & Thread Safety** — visual reminder that every `with*`, `plus*`, `minus*` returns a **new** instance.
4. **Object Creation & Initialization** — factory methods, constants, parsing.
5. **Important Methods Reference** — grouped tables with parameters, return types, exceptions, and behavior.
6. **Method Chaining** — idiomatic fluent Java 8 pipelines with step-by-step trace.
7. **Complete Executable Java 8 Examples + Expected Output + Line-by-Line Walkthroughs**.
8. **Real-World Scenarios** — tied to the 13 required use cases and linked to interactive playgrounds.
9. **Common Mistakes & Best Practices** — side-by-side "Avoid" vs. "Prefer" snippets.
10. **Common Interview Questions** — concise collapsible Q&A cards.

### Mapping of All 13 Required Practical Use Cases

| # | Required Use Case | Primary Classes | Dedicated Guide Page | Linked Playground |
|---|---|---|---|---|
| 1 | Calculate age from date of birth | `LocalDate`, `Period` | `/use-cases/age-and-experience` | Age Calculator |
| 2 | Calculate employee experience | `LocalDate`, `Period`, `ChronoUnit` | `/use-cases/age-and-experience` | Date Difference |
| 3 | Add or subtract days, months, and years | `LocalDate`, `LocalDateTime`, `Period` | `/use-cases/calendar-and-deadlines` | Date Manipulation |
| 4 | Find first and last day of a month | `LocalDate` (`lengthOfMonth`, `TemporalAdjusters`) | `/use-cases/calendar-and-deadlines` | Date Manipulation |
| 5 | Calculate remaining days until a deadline | `LocalDate`, `ChronoUnit.DAYS` | `/use-cases/calendar-and-deadlines` | Date Difference |
| 6 | Calculate working days between two dates | `LocalDate`, `DayOfWeek` (Java 8 loop — *not* `datesUntil`!) | `/use-cases/calendar-and-deadlines` | Date Difference |
| 7 | Compare two dates and times | `LocalDate`, `LocalTime`, `LocalDateTime`, `ZonedDateTime` | `/use-cases/calendar-and-deadlines` | Date Manipulation |
| 8 | Parse a date string into a Java object | `DateTimeFormatter`, `LocalDate`, `LocalDateTime` | `/use-cases/parsing-and-formatting` | Date Formatter |
| 9 | Format a date into different patterns | `DateTimeFormatter` | `/use-cases/parsing-and-formatting` | Date Formatter |
| 10 | Calculate duration between two timestamps | `Duration`, `LocalTime`, `LocalDateTime`, `ZonedDateTime` | `/use-cases/elapsed-time-and-durations` | Duration Calculator |
| 11 | Calculate time elapsed since an event | `Duration`, `Period`, `LocalDateTime`, `ZonedDateTime` | `/use-cases/elapsed-time-and-durations` | Duration Calculator |
| 12 | Convert date and time between time zones | `ZoneId`, `ZonedDateTime` (`withZoneSameInstant`) | `/use-cases/timezones-and-scheduling` | Timezone Converter |
| 13 | Schedule events in different time zones | `ZoneId`, `ZonedDateTime`, `DateTimeFormatter` | `/use-cases/timezones-and-scheduling` | Timezone Converter |

---

## 7. Complete Method Coverage Plan (Strictly Java 8)

> **Java 8 Guardrail — Explicitly Excluded Java 9+ APIs:**
> No example or method table will use APIs introduced after JDK 8:
> - `LocalDate.EPOCH`, `LocalDate.datesUntil(...)`, `LocalDate.ofInstant(...)`, `LocalDate.toEpochSecond(...)` (Java 9)
> - `LocalTime.ofInstant(...)`, `LocalTime.toEpochSecond(...)` (Java 9)
> - `Duration.toDaysPart()`, `toHoursPart()`, `toMinutesPart()`, `toSecondsPart()`, `toMillisPart()`, `toNanosPart()`, `toSeconds()`, `dividedBy(Duration)`, `truncatedTo(TemporalUnit)` (Java 9)
> - `DateTimeFormatter.localizedBy(Locale)` (Java 10)
> - Java 10+ `var`, Java 14+ records/switch expressions, Java 15+ text blocks.
> A dedicated callout page (`/guide/java8-vs-later-notes`) documents these gotchas so learners don't hit compile errors on JDK 8.

### 7.1 `java.time.LocalDate` (Date without time or timezone)
- **Constants:** `MIN`, `MAX`
- **Creation & Parsing:**
  - `now()` → `LocalDate`
  - `now(ZoneId zone)` → `LocalDate`
  - `now(Clock clock)` → `LocalDate` *(brief mention)*
  - `of(int year, int month, int dayOfMonth)` → `LocalDate`
  - `of(int year, Month month, int dayOfMonth)` → `LocalDate`
  - `ofYearDay(int year, int dayOfYear)` → `LocalDate`
  - `ofEpochDay(long epochDay)` → `LocalDate`
  - `from(TemporalAccessor temporal)` → `LocalDate`
  - `parse(CharSequence text)` → `LocalDate`
  - `parse(CharSequence text, DateTimeFormatter formatter)` → `LocalDate`
- **Getters & Calendar Info:**
  - `getYear()` → `int`, `getMonth()` → `Month`, `getMonthValue()` → `int`
  - `getDayOfMonth()` → `int`, `getDayOfWeek()` → `DayOfWeek`, `getDayOfYear()` → `int`
  - `getEra()` → `Era`, `getChronology()` → `IsoChronology`
  - `get(TemporalField field)` → `int`, `getLong(TemporalField field)` → `long`, `range(TemporalField field)` → `ValueRange`
  - `isLeapYear()` → `boolean`, `lengthOfMonth()` → `int`, `lengthOfYear()` → `int`
  - `isSupported(TemporalField field)` → `boolean`, `isSupported(TemporalUnit unit)` → `boolean`
- **Adjustment (`with*`):**
  - `withYear(int)`, `withMonth(int)`, `withDayOfMonth(int)`, `withDayOfYear(int)` → `LocalDate`
  - `with(TemporalAdjuster adjuster)` → `LocalDate` *(covers `firstDayOfMonth()`, `lastDayOfMonth()`, `next(DayOfWeek)`, etc.)*
  - `with(TemporalField field, long newValue)` → `LocalDate`
- **Arithmetic (`plus*` / `minus*`):**
  - `plusDays(long)`, `plusWeeks(long)`, `plusMonths(long)`, `plusYears(long)` → `LocalDate`
  - `plus(TemporalAmount)`, `plus(long amountToAdd, TemporalUnit unit)` → `LocalDate`
  - `minusDays(long)`, `minusWeeks(long)`, `minusMonths(long)`, `minusYears(long)` → `LocalDate`
  - `minus(TemporalAmount)`, `minus(long amountToSubtract, TemporalUnit unit)` → `LocalDate`
- **Comparison & Difference:**
  - `isBefore(ChronoLocalDate)` → `boolean`, `isAfter(ChronoLocalDate)` → `boolean`, `isEqual(ChronoLocalDate)` → `boolean`
  - `compareTo(ChronoLocalDate)` → `int`, `equals(Object)` → `boolean`
  - `until(ChronoLocalDate endDateExclusive)` → `Period`
  - `until(Temporal endExclusive, TemporalUnit unit)` → `long`
- **Conversion, Formatting & Query:**
  - `atStartOfDay()` → `LocalDateTime`, `atStartOfDay(ZoneId)` → `ZonedDateTime`
  - `atTime(LocalTime)` / `atTime(int h, int m)` / `atTime(int h, int m, int s)` / `atTime(int h, int m, int s, int ns)` → `LocalDateTime`
  - `atTime(OffsetTime)` → `OffsetDateTime` *(brief mention)*
  - `toEpochDay()` → `long`
  - `format(DateTimeFormatter formatter)` → `String`
  - `adjustInto(Temporal)` → `Temporal`, `query(TemporalQuery<R>)` → `R`, `toString()` → `String`

### 7.2 `java.time.LocalTime` (Time of day without date or timezone)
- **Constants:** `MIN`, `MAX`, `MIDNIGHT`, `NOON`
- **Creation & Parsing:**
  - `now()`, `now(ZoneId zone)`, `now(Clock clock)` → `LocalTime`
  - `of(int hour, int minute)`, `of(int hour, int minute, int second)`, `of(int hour, int minute, int second, int nanoOfSecond)` → `LocalTime`
  - `ofSecondOfDay(long secondOfDay)`, `ofNanoOfDay(long nanoOfDay)` → `LocalTime`
  - `from(TemporalAccessor temporal)` → `LocalTime`
  - `parse(CharSequence text)`, `parse(CharSequence text, DateTimeFormatter formatter)` → `LocalTime`
- **Getters & Support Checks:**
  - `getHour()`, `getMinute()`, `getSecond()`, `getNano()` → `int`
  - `get(TemporalField)` → `int`, `getLong(TemporalField)` → `long`, `range(TemporalField)` → `ValueRange`
  - `isSupported(TemporalField)`, `isSupported(TemporalUnit)` → `boolean`
- **Adjustment & Truncation:**
  - `withHour(int)`, `withMinute(int)`, `withSecond(int)`, `withNano(int)` → `LocalTime`
  - `with(TemporalAdjuster)`, `with(TemporalField, long)` → `LocalTime`
  - `truncatedTo(TemporalUnit unit)` → `LocalTime`
- **Arithmetic:**
  - `plusHours(long)`, `plusMinutes(long)`, `plusSeconds(long)`, `plusNanos(long)` → `LocalTime`
  - `plus(TemporalAmount)`, `plus(long, TemporalUnit)` → `LocalTime`
  - `minusHours(long)`, `minusMinutes(long)`, `minusSeconds(long)`, `minusNanos(long)` → `LocalTime`
  - `minus(TemporalAmount)`, `minus(long, TemporalUnit)` → `LocalTime`
  - *(Note wrap-around behavior past `23:59:59` / `00:00:00`.)*
- **Comparison & Difference:**
  - `isBefore(LocalTime)`, `isAfter(LocalTime)` → `boolean`
  - `compareTo(LocalTime)` → `int`, `equals(Object)` → `boolean`
  - `until(Temporal endExclusive, TemporalUnit unit)` → `long`
- **Conversion, Formatting & Query:**
  - `atDate(LocalDate)` → `LocalDateTime`, `atOffset(ZoneOffset)` → `OffsetTime` *(brief mention)*
  - `toSecondOfDay()` → `int`, `toNanoOfDay()` → `long`
  - `format(DateTimeFormatter)` → `String`
  - `adjustInto(Temporal)`, `query(TemporalQuery<R>)`, `toString()`

### 7.3 `java.time.LocalDateTime` (Date + time without timezone)
- **Constants:** `MIN`, `MAX`
- **Creation & Parsing:**
  - `now()`, `now(ZoneId)`, `now(Clock)` → `LocalDateTime`
  - `of(LocalDate date, LocalTime time)` → `LocalDateTime`
  - `of(int y, int m, int d, int h, int min)` (+ `s`, `ns`, and `Month` enum overloads) → `LocalDateTime`
  - `ofInstant(Instant instant, ZoneId zone)` → `LocalDateTime`
  - `ofEpochSecond(long epochSecond, int nanoOfSecond, ZoneOffset offset)` → `LocalDateTime`
  - `from(TemporalAccessor)` → `LocalDateTime`
  - `parse(CharSequence)`, `parse(CharSequence, DateTimeFormatter)` → `LocalDateTime`
- **Getters & Decomposition:**
  - `toLocalDate()` → `LocalDate`, `toLocalTime()` → `LocalTime`
  - `getYear()`, `getMonth()`, `getMonthValue()`, `getDayOfMonth()`, `getDayOfWeek()`, `getDayOfYear()`
  - `getHour()`, `getMinute()`, `getSecond()`, `getNano()`
  - `get(TemporalField)`, `getLong(TemporalField)`, `range(TemporalField)`
  - `isSupported(TemporalField)`, `isSupported(TemporalUnit)`
- **Adjustment & Truncation:**
  - `withYear(int)`, `withMonth(int)`, `withDayOfMonth(int)`, `withDayOfYear(int)` → `LocalDateTime`
  - `withHour(int)`, `withMinute(int)`, `withSecond(int)`, `withNano(int)` → `LocalDateTime`
  - `with(TemporalAdjuster)`, `with(TemporalField, long)` → `LocalDateTime`
  - `truncatedTo(TemporalUnit)` → `LocalDateTime`
- **Arithmetic:**
  - `plusYears`, `plusMonths`, `plusWeeks`, `plusDays`, `plusHours`, `plusMinutes`, `plusSeconds`, `plusNanos` → `LocalDateTime`
  - `plus(TemporalAmount)`, `plus(long, TemporalUnit)` → `LocalDateTime`
  - `minusYears`, `minusMonths`, `minusWeeks`, `minusDays`, `minusHours`, `minusMinutes`, `minusSeconds`, `minusNanos` → `LocalDateTime`
  - `minus(TemporalAmount)`, `minus(long, TemporalUnit)` → `LocalDateTime`
- **Comparison & Difference:**
  - `isBefore(ChronoLocalDateTime<?>)`, `isAfter(ChronoLocalDateTime<?>)`, `isEqual(ChronoLocalDateTime<?>)` → `boolean`
  - `compareTo(ChronoLocalDateTime<?>)` → `int`, `equals(Object)` → `boolean`
  - `until(Temporal endExclusive, TemporalUnit unit)` → `long`
- **Conversion, Formatting & Query:**
  - `atZone(ZoneId)` → `ZonedDateTime`, `atOffset(ZoneOffset)` → `OffsetDateTime`
  - `toInstant(ZoneOffset)` → `Instant`, `toEpochSecond(ZoneOffset)` → `long` *(inherited from `ChronoLocalDateTime`)*
  - `format(DateTimeFormatter)` → `String`
  - `adjustInto(Temporal)`, `query(TemporalQuery<R>)`, `toString()`

### 7.4 `java.time.format.DateTimeFormatter` (Formatting & parsing)
- **Predefined Constants:**
  - `ISO_LOCAL_DATE`, `ISO_LOCAL_TIME`, `ISO_LOCAL_DATE_TIME`
  - `ISO_DATE`, `ISO_TIME`, `ISO_DATE_TIME`
  - `ISO_OFFSET_DATE_TIME`, `ISO_ZONED_DATE_TIME`, `ISO_INSTANT`
  - `BASIC_ISO_DATE`, `ISO_ORDINAL_DATE`, `ISO_WEEK_DATE`, `RFC_1123_DATE_TIME`
- **Creation:**
  - `ofPattern(String pattern)` → `DateTimeFormatter`
  - `ofPattern(String pattern, Locale locale)` → `DateTimeFormatter`
  - `ofLocalizedDate(FormatStyle)` → `DateTimeFormatter`
  - `ofLocalizedTime(FormatStyle)` → `DateTimeFormatter`
  - `ofLocalizedDateTime(FormatStyle)` → `DateTimeFormatter`
  - `ofLocalizedDateTime(FormatStyle dateStyle, FormatStyle timeStyle)` → `DateTimeFormatter`
- **Formatting:**
  - `format(TemporalAccessor temporal)` → `String`
  - `formatTo(TemporalAccessor temporal, Appendable appendable)` → `void`
- **Parsing:**
  - `parse(CharSequence text)` → `TemporalAccessor`
  - `parse(CharSequence text, ParsePosition position)` → `TemporalAccessor`
  - `parse(CharSequence text, TemporalQuery<T> query)` → `T`
  - `parseBest(CharSequence text, TemporalQuery<?>... queries)` → `TemporalAccessor`
  - `parseUnresolved(CharSequence text, ParsePosition position)` → `TemporalAccessor`
- **Immutable Configuration (`with*`) & Getters:**
  - `withLocale(Locale)` / `getLocale()`
  - `withZone(ZoneId)` / `getZone()`
  - `withResolverStyle(ResolverStyle)` / `getResolverStyle()` *(explain `STRICT` `uuuu` vs. `yyyy` pitfall!)*
  - `withResolverFields(TemporalField...)`, `withResolverFields(Set<TemporalField>)` / `getResolverFields()`
  - `withDecimalStyle(DecimalStyle)` / `getDecimalStyle()`
  - `withChronology(Chronology)` / `getChronology()`
- **Interop & Parse Helpers:**
  - `toFormat()` → `java.text.Format`, `toFormat(TemporalQuery<?>)` → `java.text.Format`
  - `parsedExcessDays()` → `TemporalQuery<Period>`, `parsedLeapSecond()` → `TemporalQuery<Boolean>`
- **Pattern Letters Deep Dive:** `y`/`u` vs `Y` (week-based year trap!), `M` vs `L`, `d` vs `D`, `E`/`e`, `H`/`h`/`k`/`K`/`a`, `m`, `s`, `S`/`n`, `z`/`Z`/`X`/`x`/`O`/`V`, escaping literals `'...'`, optional sections `[...]`.

### 7.5 `java.time.Period` (Date-based amount: years, months, days)
- **Constants:** `ZERO`
- **Creation & Parsing:**
  - `of(int years, int months, int days)` → `Period`
  - `ofYears(int)`, `ofMonths(int)`, `ofWeeks(int)`, `ofDays(int)` → `Period`
  - `between(LocalDate startDateInclusive, LocalDate endDateExclusive)` → `Period`
  - `from(TemporalAmount amount)` → `Period`
  - `parse(CharSequence text)` → `Period` *(ISO-8601 `PnYnMnD`, `PnW`)*
- **Getters & State:**
  - `getYears()`, `getMonths()`, `getDays()` → `int`
  - `get(TemporalUnit unit)` → `long`, `getUnits()` → `List<TemporalUnit>`
  - `isZero()`, `isNegative()` → `boolean`
- **Adjustment (`with*`):**
  - `withYears(int)`, `withMonths(int)`, `withDays(int)` → `Period`
- **Arithmetic & Normalization:**
  - `plus(TemporalAmount)`, `plusYears(long)`, `plusMonths(long)`, `plusDays(long)` → `Period`
  - `minus(TemporalAmount)`, `minusYears(long)`, `minusMonths(long)`, `minusDays(long)` → `Period`
  - `multipliedBy(int scalar)` → `Period`
  - `negated()` → `Period`
  - `normalized()` → `Period` *(explains why `days` are NOT rolled into `months`)*
  - `toTotalMonths()` → `long`
- **Applying & Equality:**
  - `addTo(Temporal)`, `subtractFrom(Temporal)` → `Temporal`
  - `equals(Object)` → `boolean` *(explains `P1Y` != `P12M` until normalized)*, `hashCode()`, `toString()`

### 7.6 `java.time.Duration` (Time-based amount: seconds & nanoseconds)
- **Constants:** `ZERO`
- **Creation & Parsing:**
  - `of(long amount, TemporalUnit unit)` → `Duration`
  - `ofDays(long)`, `ofHours(long)`, `ofMinutes(long)`, `ofSeconds(long)`, `ofSeconds(long seconds, long nanoAdjustment)`, `ofMillis(long)`, `ofNanos(long)` → `Duration`
  - `between(Temporal startInclusive, Temporal endExclusive)` → `Duration` *(covers why `LocalDate` throws `UnsupportedTemporalTypeException`)*
  - `from(TemporalAmount amount)` → `Duration`
  - `parse(CharSequence text)` → `Duration` *(ISO-8601 `PnDTnHnMn.nS`)*
- **Getters & State:**
  - `getSeconds()` → `long`, `getNano()` → `int`
  - `get(TemporalUnit)` → `long`, `getUnits()` → `List<TemporalUnit>`
  - `isZero()`, `isNegative()` → `boolean`
- **Adjustment (`with*`):**
  - `withSeconds(long)`, `withNanos(int)` → `Duration`
- **Arithmetic:**
  - `plus(Duration)`, `plus(long amountToAdd, TemporalUnit unit)` → `Duration`
  - `plusDays(long)`, `plusHours(long)`, `plusMinutes(long)`, `plusSeconds(long)`, `plusMillis(long)`, `plusNanos(long)` → `Duration`
  - `minus(Duration)`, `minus(long amountToSubtract, TemporalUnit unit)` → `Duration`
  - `minusDays(long)`, `minusHours(long)`, `minusMinutes(long)`, `minusSeconds(long)`, `minusMillis(long)`, `minusNanos(long)` → `Duration`
  - `multipliedBy(long multiplicand)`, `dividedBy(long divisor)` → `Duration`
  - `negated()`, `abs()` → `Duration`
- **Conversions (Java 8):**
  - `toDays()`, `toHours()`, `toMinutes()`, `toMillis()`, `toNanos()` → `long`
  - *(Explicit Java 8 recipe showing how to compute `H:M:S` parts without Java 9's `*Part()` methods.)*
- **Applying, Comparison & Equality:**
  - `addTo(Temporal)`, `subtractFrom(Temporal)` → `Temporal`
  - `compareTo(Duration)` → `int`, `equals(Object)` → `boolean`, `hashCode()`, `toString()`

### 7.7 `java.time.ZoneId` & `java.time.ZonedDateTime`
#### `ZoneId`
- **Constants:** `SHORT_IDS` (`Map<String, String>`)
- **Discovery & Factories:**
  - `systemDefault()` → `ZoneId`
  - `getAvailableZoneIds()` → `Set<String>`
  - `of(String zoneId)` → `ZoneId`
  - `of(String zoneId, Map<String, String> aliasMap)` → `ZoneId`
  - `ofOffset(String prefix, ZoneOffset offset)` → `ZoneId`
  - `from(TemporalAccessor temporal)` → `ZoneId`
- **Inspection & Rules:**
  - `getId()` → `String`
  - `getDisplayName(TextStyle style, Locale locale)` → `String`
  - `getRules()` → `ZoneRules` *(used briefly to demonstrate checking DST transitions)*
  - `normalized()` → `ZoneId`
  - `equals(Object)`, `hashCode()`, `toString()`

#### `ZonedDateTime`
- **Creation & Parsing:**
  - `now()`, `now(ZoneId)`, `now(Clock)` → `ZonedDateTime`
  - `of(LocalDate, LocalTime, ZoneId)`, `of(LocalDateTime, ZoneId)` → `ZonedDateTime`
  - `of(int y, int m, int d, int h, int min, int s, int ns, ZoneId zone)` → `ZonedDateTime`
  - `ofLocal(LocalDateTime, ZoneId, ZoneOffset preferredOffset)` → `ZonedDateTime`
  - `ofInstant(Instant, ZoneId)`, `ofInstant(LocalDateTime, ZoneOffset, ZoneId)` → `ZonedDateTime`
  - `ofStrict(LocalDateTime, ZoneOffset, ZoneId)` → `ZonedDateTime`
  - `from(TemporalAccessor)` → `ZonedDateTime`
  - `parse(CharSequence)`, `parse(CharSequence, DateTimeFormatter)` → `ZonedDateTime`
- **Getters & Decomposition:**
  - `getZone()` → `ZoneId`, `getOffset()` → `ZoneOffset`
  - `toLocalDateTime()`, `toLocalDate()`, `toLocalTime()`, `toOffsetDateTime()`
  - `getYear()`, `getMonth()`, `getMonthValue()`, `getDayOfMonth()`, `getDayOfWeek()`, `getDayOfYear()`
  - `getHour()`, `getMinute()`, `getSecond()`, `getNano()`
  - `get(TemporalField)`, `getLong(TemporalField)`, `range(TemporalField)`
  - `isSupported(TemporalField)`, `isSupported(TemporalUnit)`
- **Zone Conversions & DST Overlap Handling:**
  - `withZoneSameInstant(ZoneId)` → `ZonedDateTime`
  - `withZoneSameLocal(ZoneId)` → `ZonedDateTime`
  - `withFixedOffsetZone()` → `ZonedDateTime`
  - `withEarlierOffsetAtOverlap()`, `withLaterOffsetAtOverlap()` → `ZonedDateTime`
- **Adjustment & Truncation:**
  - `withYear`, `withMonth`, `withDayOfMonth`, `withDayOfYear`, `withHour`, `withMinute`, `withSecond`, `withNano`
  - `with(TemporalAdjuster)`, `with(TemporalField, long)`, `truncatedTo(TemporalUnit)`
- **Arithmetic:**
  - `plusYears`, `plusMonths`, `plusWeeks`, `plusDays`, `plusHours`, `plusMinutes`, `plusSeconds`, `plusNanos`, `plus(TemporalAmount)`, `plus(long, TemporalUnit)`
  - `minusYears`, `minusMonths`, `minusWeeks`, `minusDays`, `minusHours`, `minusMinutes`, `minusSeconds`, `minusNanos`, `minus(TemporalAmount)`, `minus(long, TemporalUnit)`
  - *(Highlights DST-aware distinction between adding `Period.ofDays(1)` vs `Duration.ofHours(24)` across spring-forward/fall-back boundaries!)*
- **Comparison, Difference & Conversion:**
  - `until(Temporal endExclusive, TemporalUnit unit)` → `long`
  - Inherited from `ChronoZonedDateTime`: `isBefore(...)`, `isAfter(...)`, `isEqual(...)`, `compareTo(...)`, `toInstant()`, `toEpochSecond()`
  - `format(DateTimeFormatter)` → `String`, `query(TemporalQuery<R>)`, `toString()`

---

## 8. Interactive Playgrounds Plan (All 7 Tools)

Every playground shares `PlaygroundShell.vue` featuring:
- **Mandatory Disclaimer Banner (`JsSimulationNotice.vue`):**
  > *"Interactive preview calculated in your browser using JavaScript (`Intl` / pure JS). The Java 8 snippet below is generated reference code — it is not executed on a JVM."*
- Split-pane UI (stacked on mobile): **Inputs** on left, **Live Preview + Equivalent Java 8 Code** (with Copy button) on right.
- Graceful inline validation (never crashing on invalid dates, blank inputs, or bad format tokens).
- Reset & curated preset buttons so beginners can explore immediately.

| # | Tool | Inputs & Controls | Live Browser Calculations (JS) | Generated Java 8 Code |
|---|---|---|---|---|
| 1 | **Date Formatter** | Date/time picker, editable pattern string, preset pattern chips (`dd/MM/yyyy`, `MMM dd, yyyy`, `yyyy-MM-dd HH:mm:ss`, `EEE, dd MMM yyyy`, etc.), locale selector (`en-US`, `en-GB`, `fr-FR`, `de-DE`, `ja-JP`, `hi-IN`). | Real-time formatted string via custom Java-pattern-to-output preview engine (`javaPatternPreview.js`). Token breakdown table showing each symbol matched. Flags unsupported Java tokens transparently instead of guessing. | `LocalDateTime` + `DateTimeFormatter.ofPattern(pattern, Locale)` + `.format(...)`. |
| 2 | **Date Difference Calculator** | Start `date`, End `date`, toggle for "Include end date?", optional weekend/working-days panel. | Calendar breakdown (`Y years, M months, D days`), total days, total weeks, total months (approx/exact), and **working days** (Mon–Fri excluding weekends, plus optional custom holiday date list). Clear notice when Start > End (negative). | `Period.between(start, end)`, `ChronoUnit.DAYS.between(...)`, plus Java 8 `while` loop for working days. |
| 3 | **Age Calculator** | Date of Birth picker, "Calculate as of" date (defaults to today). | Exact age (`Y years, M months, D days`), total days/weeks/months lived, day of week born, leap-year birthday handling (`Feb 29` note), countdown to next birthday. | `Period.between(dob, asOf)` + `nextBirthday` calculation using `LocalDate`. |
| 4 | **Time Calculator** | Base time (`HH:mm:ss`), operation selector (`+` / `−`), delta inputs (hours, minutes, seconds), preset chips (`+45m`, `+2h 30m`, `-90m`). | Result time with **midnight wrap-around detection** (e.g., `+1 day` or `-1 day`), total seconds/minutes of day, before/after comparison relative to base. | `LocalTime.of(...)` chained with `.plusHours/.plusMinutes/.plusSeconds` (or `minus*`). |
| 5 | **Timezone Converter** | Source date & time, source `ZoneId` searchable dropdown, target `ZoneId` (multi-target compare up to 4 zones!), quick toggle for `Same Instant` vs `Same Local Wall-Clock`. | Instant-accurate conversions via `Intl.DateTimeFormat` with IANA time zones, UTC offset display for both zones, hour offset delta, DST indicator (compares Jan vs Jul offset), "next day / previous day" badge. | `ZonedDateTime.of(...)` + `.withZoneSameInstant(ZoneId.of(...))` (or `.withZoneSameLocal(...)`) + `.format(...)`. |
| 6 | **Duration Calculator** | Start date-time & End date-time (with seconds), optional "Use Now" button, unit display selector. | Elapsed breakdown (`days, hours, minutes, seconds` computed via remainder math matching Java 8!), total hours, total minutes, total seconds, ISO-8601 duration string (`PT...`), negative duration indicator. | `Duration.between(start, end)` + Java 8-safe `toHours()`/`minusHours()` breakdown (explicitly avoiding Java 9 `toHoursPart()`). |
| 7 | **Date Manipulation Playground** | Seed `LocalDate` or `LocalDateTime`, interactive step builder (add/remove steps: `plusDays`, `minusMonths`, `plusYears`, `withDayOfMonth`, `firstDayOfMonth`, `lastDayOfMonth`, `next(DayOfWeek)`), optional comparison target date. | Step-by-step immutable trace table showing each intermediate value (proving original date never mutates!), final value, day-of-week, leap year flag, and `isBefore` / `isAfter` / `isEqual` vs target date. | Fluent Java 8 method-chaining snippet generated directly from the active step list! |

---

## 9. UI/UX Design System

### Visual Direction
A calm, razor-sharp developer docs aesthetic inspired by **Vue.js / VitePress documentation**: generous whitespace, crisp borders, restrained color usage, and typography engineered for reading code and prose together.

### Color Palette Tokens (`src/styles/tokens.css`)
- **Accent Brand Color:** Java-inspired Warm Amber/Coral paired with crisp Slate Blue for API links:
  - Light mode: Background `#ffffff`, Subtle Surface `#f6f8fa`, Border `#e5e7eb`, Text `#1f2937`, Muted `#64748b`, Primary Accent `#0f766e` (clean teal-emerald reminiscent of Vue clarity with distinct identity) + Java warm highlight `#c2410c` (sparingly for `JDK 8` pills/warnings).
  - Dark mode: Background `#111827` (or `#161618` neutral dark), Subtle Surface `#1e222a`, Border `#2e3440`, Text `#e5e7eb`, Muted `#94a3b8`, Primary Accent `#2dd4bf`, Java highlight `#fb923c`.
- **Semantic Callout Colors:**
  - `tip`: Teal tint + solid left border
  - `warning` / `java8`: Amber tint + solid left border
  - `mistake`: Rose tint (`Avoid` / `Prefer` diff styling)
  - `interview`: Indigo/Slate collapsible card
  - `output`: Neutral monospace console surface (subtle dark/light terminal distinction)
  - `js-notice`: Clear info banner with flask/browser icon on every playground

### Typography
- **UI & Prose:** `Inter` (loaded cleanly with `system-ui, -apple-system, sans-serif` fallback).
- **Code & Inline Symbols:** `JetBrains Mono` (with `ui-monospace, Consolas, monospace` fallback).
- **Scale:** Base prose `15.5px` / line-height `1.7`, code blocks `13.5px` / line-height `1.65`, tight negative tracking on `h1`/`h2`.

### Key Polish Details
- **Zero FOUC Theme Toggle:** Tiny inline script in `index.html` applies saved `theme` attribute before Vue mounts.
- **Accessible by Default:** Keyboard-navigable Search Modal (`Ctrl/Cmd+K`, `↑/↓`, `Enter`, `Esc`), visible `:focus-visible` outlines, WCAG AA contrast in both light and dark modes, `aria-expanded` on drawers/accordions.
- **Smooth Navigation:** Clicking any heading copies/jumps to its `#anchor`, active right-sidebar link smoothly updates on scroll, and `scroll-margin-top` offsets the sticky header.
- **Micro-UX for Learners:** Interactive class badges in prose, copy-button check animation, and clear visual distinction between `Period` (calendar) vs `Duration` (exact clock/nanosecond) icons.

---

## 10. Content Creation & Quality Strategy

### Authoring Workflow
1. **Data First:** Author structured method catalogs (`src/data/methods/*.js`) for all 7 modules first so every method signature, parameter type, return type, and description stays consistent across class pages, cheat sheet, and search.
2. **Modular Writing:** Write guide pages first → `LocalDate` (gold-standard template) → `LocalTime` → `LocalDateTime` → `DateTimeFormatter` → `Period` → `Duration` → `ZoneId` & `ZonedDateTime` → Use Cases → Consolidated Reference/Interview pages.
3. **Example Quality Checklist (every snippet):**
   - Strictly Java 8 syntax (compiles on `javac -source 8 -target 8`).
   - Uses explicit `import java.time.*;` (or specific class imports so beginners see package names).
   - Fixed inputs (e.g., `LocalDate.of(2025, 3, 15)`) wherever possible so **Expected Output** is deterministic and reproducible — note explicitly when `now()` output varies by run date/timezone.
   - Line-by-line commentary for non-obvious behavior (e.g., exclusive end date in `Period.between`, `ResolverStyle.STRICT` needing `uuuu`, DST gaps/overlaps).
4. **Automated Java 8 Guardrail (Optional QA):** A Node script (`scripts/verify-java-examples.mjs`) scans all Markdown files for forbidden Java 9+ tokens (`datesUntil`, `toHoursPart`, `toDaysPart`, `localizedBy`, `LocalDate.EPOCH`, `var `) and flags any accidental drift. If JDK is installed locally, it can also compile extracted complete-class examples with `--release 8` (or `-source 8 -target 8`).
5. **Search Index Hygiene:** Every Markdown file provides structured frontmatter:
   ```yaml
   ---
   title: "Manipulating & Comparing Dates"
   description: "Add, subtract, adjust, and compare LocalDate instances safely."
   module: "LocalDate"
   section: "classes"
   difficulty: "Beginner"
   readTime: "7 min"
   relatedPlayground: "/playgrounds/date-manipulation"
   keywords: ["plusDays", "minusMonths", "TemporalAdjusters", "isBefore", "isAfter", "until"]
   ---
   ```
   The Vite plugin automatically extracts frontmatter, headings, and stripped text into the search index.

---

## 11. Testing & Verification Strategy

1. **Unit Tests (`Vitest`):**
   - `dateEngine.test.js`: leap years (2024 vs 2025 vs 2000 vs 1900), month-end clamping (`Jan 31 + 1 month` → `Feb 28/29`), negative differences, midnight wrap-around (`23:30 + 90m` → `01:00`), `Duration` breakdown math matching Java 8.
   - `workingDays.test.js`: weekend boundaries, same-day range, inverted ranges, custom holiday exclusions.
   - `javaPatternPreview.test.js`: standard Java tokens (`yyyy`, `MM`, `MMM`, `dd`, `EEEE`, `HH`, `hh`, `a`, `mm`, `ss`, `'quoted literals'`), invalid/unsupported token warnings.
   - `javaCodeGen.test.js`: validates generated snippets contain strictly Java 8 APIs and escape user strings cleanly.
2. **Component & Navigation Smoke Tests:**
   - All 39+ routes resolve cleanly (no broken links or missing Markdown imports).
   - Theme toggle switches DOM state and persists to `localStorage`.
   - Search modal returns expected hits for method names (`withZoneSameInstant`, `ofPattern`, `normalized`, `toTotalMonths`).
3. **Visual, Responsive & Production Build QA:**
   - `npm run build` succeeds with zero unresolved links or bundle warnings.
   - Browser visual inspection across Desktop (`1440px`), Tablet (`900px`), and Mobile (`390px`) in both Light and Dark themes.
   - Verify no horizontal overflow on prose or playground panels, and verify copy buttons and `Ctrl+K` search shortcut.
4. **Java 8 Scope & Token Audit:**
   - Run automated regex audit checking zero Java 9+ methods or out-of-scope `java.time` modules promoted as standalone pages.

---

## 12. Development Phases & Milestones

| Phase | Milestone | Key Deliverables | Exit Criteria |
|---|---|---|---|
| **Phase 1: Foundation & Shell** | Project scaffold & docs engine | Vite + Vue 3 + Router setup, CSS tokens (light/dark), `vite-plugin-docs.js` (Markdown + Shiki + TOC + search index), `AppHeader`, `LeftSidebar`, `RightToc`, `DocFooterNav`, `SearchModal`, Home & 404 views. | App builds cleanly; theme toggle, responsive drawers, Shiki highlighting, copy button, and `Ctrl+K` search work on sample pages. |
| **Phase 2: Core Data & First Complete Module** | Method catalogs + gold-standard class | `src/data/methods/*.js` for all 7 modules; complete Guide pages (`/guide/*`); complete `LocalDate` module (5 pages) establishing exact tone, output blocks, mistakes, and interview Q&A style. | `LocalDate` and Guide pages reviewed for depth, readability, and Java 8 accuracy. |
| **Phase 3: Remaining 6 Class Modules** | Complete API curriculum | Author `LocalTime`, `LocalDateTime`, `DateTimeFormatter`, `Period`, `Duration`, and `ZoneId` & `ZonedDateTime` modules with full method coverage, runnable examples, expected outputs, mistakes, and interview Q&As. | Every method in Section 7 is documented with explanation and practical example. |
| **Phase 4: Use Cases & Quick Reference** | Practical recipes & cheat sheets | 5 Use Case pages covering all 13 required scenarios; searchable `MethodCheatSheet` view; `pattern-letters.md`; consolidated `interview-questions.md`. | All 13 use cases cross-linked from class pages and playgrounds. |
| **Phase 5: Interactive Playgrounds** | 7 client-side tools | `dateEngine.js`, `workingDays.js`, `javaPatternPreview.js`, `javaCodeGen.js`, `highlightJavaLite.js`, `PlaygroundShell.vue` + `JsSimulationNotice.vue`, and all 7 interactive tools. | Every tool works smoothly on desktop & mobile, validates edge cases, shows clear JS disclaimer, and outputs copyable Java 8 code. |
| **Phase 6: QA, Tests & Polish** | Release readiness | Unit tests (`Vitest`), Java 8 forbidden-token audit, broken-link check, accessibility/contrast polish, responsive & dark/light visual verification, production build check. | All tests pass, `npm run build` clean, responsive screenshots verified. |

---

## 13. Decisions Needed Before Coding

Please review the plan above and confirm or adjust any of these before I begin **Phase 1**:
1. **Styling & Accent Color:** Do you like the **clean Vue/VitePress-inspired design** with **Teal (`#0f766e` / `#2dd4bf`) + Warm Java Amber (`#c2410c` / `#fb923c`)** accents, or would you prefer another palette (e.g., Java blue/orange or pure Vue green)?
2. **Search Library:** Proceed with **MiniSearch** (tiny, exact + prefix + fuzzy matching for method names)?
3. **Class Page Granularity:** Confirm **multi-page per class** (3–5 focused subpages per module, ~39 pages total) vs. one long single page per class (7 long pages).
4. **Java 8 Verification:** Should I include the optional Node script checking for forbidden Java 9+ APIs (and compiling snippets if JDK is available locally)?
5. **Approval to Start:** Once confirmed, I will start immediately with **Phase 1 (Foundation & Shell)**.
