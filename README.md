# Java 8 Date & Time Documentation

Interactive developer documentation and browser-side playgrounds strictly focused on the 7 core modules of the **Java 8 `java.time` API**:

1. `LocalDate`
2. `LocalTime`
3. `LocalDateTime`
4. `DateTimeFormatter`
5. `Period`
6. `Duration`
7. `ZoneId` & `ZonedDateTime`

Built with **Vue 3**, **Vite**, **Vue Router**, **Markdown + Shiki** (dual light/dark themes), and **MiniSearch**.

## Features
- 40 structured Markdown documentation pages with runnable Java 8 examples, expected output, common mistakes, and interview Q&As
- 13 real-world use cases mapped to dedicated guides and interactive tools
- Searchable and filterable Method Cheat Sheet
- 7 interactive browser-side playgrounds generating copy-ready Java 8 code (with explicit notices separating JS previews from JVM execution)
- Responsive 3-column Vue.js-inspired layout, `Ctrl/Cmd+K` search, and light/dark theme toggle

## Scripts

```bash
npm install
npm run dev          # Start local dev server
npm run build        # Build static production bundle into dist/
npm run test         # Run Vitest unit tests
npm run audit:java8  # Verify snippets contain no Java 9+ APIs and compile/run under JDK --release 8
```
