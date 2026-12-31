// Generates strictly Java 8-compatible reference snippets from playground inputs.

function escapeJavaString(str) {
  return String(str)
    .replace(/\\/g, '\\\\')
    .replace(/"/g, '\\"')
}

function localeToJava(locale) {
  const map = {
    'en-US': 'Locale.US',
    'en-GB': 'Locale.UK',
    'fr-FR': 'Locale.FRENCH',
    'de-DE': 'Locale.GERMAN',
    'ja-JP': 'Locale.JAPANESE',
    'hi-IN': 'new Locale("hi", "IN")'
  }
  return map[locale] || `Locale.forLanguageTag("${escapeJavaString(locale)}")`
}

export function genFormatterCode(ldt, pattern, locale) {
  const needsLocale = locale && locale !== 'en-US'
  const locImport = needsLocale || locale === 'en-US' ? 'import java.util.Locale;\n' : ''
  return `import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
${locImport}
LocalDateTime dt = LocalDateTime.of(${ldt.year}, ${ldt.month}, ${ldt.day}, ${ldt.hour}, ${ldt.minute}, ${ldt.second || 0});
DateTimeFormatter formatter = DateTimeFormatter.ofPattern("${escapeJavaString(pattern)}", ${localeToJava(locale)});
String formatted = dt.format(formatter);
System.out.println(formatted);`
}

export function genDateDifferenceCode(start, end, includeEnd) {
  const endExpr = includeEnd ? 'end.plusDays(1)' : 'end'
  return `import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.Period;
import java.time.temporal.ChronoUnit;

LocalDate start = LocalDate.of(${start.year}, ${start.month}, ${start.day});
LocalDate end = LocalDate.of(${end.year}, ${end.month}, ${end.day});

Period period = Period.between(start, ${endExpr});
long totalDays = ChronoUnit.DAYS.between(start, ${endExpr});

// Java 8 working days loop (datesUntil was added in Java 9)
long workingDays = 0;
LocalDate cursor = start;
while (${includeEnd ? '!cursor.isAfter(end)' : 'cursor.isBefore(end)'}) {
    DayOfWeek dow = cursor.getDayOfWeek();
    if (dow != DayOfWeek.SATURDAY && dow != DayOfWeek.SUNDAY) {
        workingDays++;
    }
    cursor = cursor.plusDays(1);
}`
}

export function genAgeCode(dob, asOf) {
  return `import java.time.LocalDate;
import java.time.Period;
import java.time.temporal.ChronoUnit;

LocalDate dob = LocalDate.of(${dob.year}, ${dob.month}, ${dob.day});
LocalDate asOf = LocalDate.of(${asOf.year}, ${asOf.month}, ${asOf.day});

Period age = Period.between(dob, asOf);
long totalDays = ChronoUnit.DAYS.between(dob, asOf);

LocalDate nextBirthday = dob.withYear(asOf.getYear());
if (!nextBirthday.isAfter(asOf)) {
    nextBirthday = nextBirthday.plusYears(1);
}
long daysToBirthday = ChronoUnit.DAYS.between(asOf, nextBirthday);`
}

export function genTimeCalcCode(base, op, h, m, s) {
  const prefix = op === '-' ? 'minus' : 'plus'
  const lines = [`LocalTime base = LocalTime.of(${base.hour}, ${base.minute}, ${base.second});`]
  const chain = []
  if (h) chain.push(`    .${prefix}Hours(${h})`)
  if (m) chain.push(`    .${prefix}Minutes(${m})`)
  if (s) chain.push(`    .${prefix}Seconds(${s})`)

  if (!chain.length) {
    lines.push('LocalTime result = base;')
  } else {
    lines.push('LocalTime result = base')
    lines.push(chain.join('\n') + ';')
  }
  lines.push('System.out.println(result);')
  return `import java.time.LocalTime;\n\n` + lines.join('\n')
}

export function genTimezoneCode(ldt, sourceZone, targetZones, mode) {
  const method = mode === 'local' ? 'withZoneSameLocal' : 'withZoneSameInstant'
  const targetLines = targetZones.map(
    (z, i) => `ZonedDateTime t${i + 1} = source.${method}(ZoneId.of("${escapeJavaString(z)}"));\nSystem.out.println("${escapeJavaString(z)}: " + t${i + 1}.format(fmt));`
  )
  return `import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.time.format.DateTimeFormatter;

ZonedDateTime source = ZonedDateTime.of(
        LocalDateTime.of(${ldt.year}, ${ldt.month}, ${ldt.day}, ${ldt.hour}, ${ldt.minute}, ${ldt.second || 0}),
        ZoneId.of("${escapeJavaString(sourceZone)}"));
DateTimeFormatter fmt = DateTimeFormatter.ofPattern("dd MMM yyyy hh:mm a z (XXX)");

${targetLines.join('\n')}`
}

export function genDurationCode(start, end) {
  return `import java.time.Duration;
import java.time.LocalDateTime;

LocalDateTime start = LocalDateTime.of(${start.year}, ${start.month}, ${start.day}, ${start.hour}, ${start.minute}, ${start.second || 0});
LocalDateTime end = LocalDateTime.of(${end.year}, ${end.month}, ${end.day}, ${end.hour}, ${end.minute}, ${end.second || 0});

Duration d = Duration.between(start, end);
Duration abs = d.abs();

// Java 8-safe breakdown (no Java 9 *Part() methods)
long days = abs.toDays();
long hours = abs.minusDays(days).toHours();
long minutes = abs.minusDays(days).minusHours(hours).toMinutes();
long seconds = abs.minusDays(days).minusHours(hours).minusMinutes(minutes).getSeconds();`
}

export function genManipulationCode(seed, steps, compareTarget) {
  const needsAdjusters = steps.some((s) =>
    ['firstDayOfMonth', 'lastDayOfMonth', 'nextDow'].includes(s.op)
  )
  const imports = [
    'import java.time.LocalDate;',
    needsAdjusters ? 'import java.time.temporal.TemporalAdjusters;' : '',
    steps.some((s) => s.op === 'nextDow') ? 'import java.time.DayOfWeek;' : ''
  ].filter(Boolean)

  const dowEnum = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY']
  const chain = steps.map((s) => {
    switch (s.op) {
      case 'plusDays': return `    .plusDays(${s.value})`
      case 'minusDays': return `    .minusDays(${s.value})`
      case 'plusWeeks': return `    .plusWeeks(${s.value})`
      case 'plusMonths': return `    .plusMonths(${s.value})`
      case 'minusMonths': return `    .minusMonths(${s.value})`
      case 'plusYears': return `    .plusYears(${s.value})`
      case 'minusYears': return `    .minusYears(${s.value})`
      case 'withDayOfMonth': return `    .withDayOfMonth(${s.value})`
      case 'firstDayOfMonth': return `    .with(TemporalAdjusters.firstDayOfMonth())`
      case 'lastDayOfMonth': return `    .with(TemporalAdjusters.lastDayOfMonth())`
      case 'nextDow': return `    .with(TemporalAdjusters.next(DayOfWeek.${dowEnum[s.value] || 'MONDAY'}))`
      default: return ''
    }
  }).filter(Boolean)

  let code = `${imports.join('\n')}\n\nLocalDate original = LocalDate.of(${seed.year}, ${seed.month}, ${seed.day});\n`
  if (chain.length) {
    code += `LocalDate result = original\n${chain.join('\n')};\n`
  } else {
    code += `LocalDate result = original;\n`
  }

  if (compareTarget) {
    code += `\nLocalDate target = LocalDate.of(${compareTarget.year}, ${compareTarget.month}, ${compareTarget.day});
boolean isBefore = result.isBefore(target);
boolean isAfter = result.isAfter(target);
boolean isEqual = result.isEqual(target);`
  }
  return code
}
