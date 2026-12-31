import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { execFileSync } from 'node:child_process'

const contentDir = path.resolve('src/content')
const forbiddenPatterns = [
  { regex: /\.datesUntil\s*\(/, label: 'LocalDate.datesUntil() (Java 9+)' },
  { regex: /\.toDaysPart\s*\(/, label: 'Duration.toDaysPart() (Java 9+)' },
  { regex: /\.toHoursPart\s*\(/, label: 'Duration.toHoursPart() (Java 9+)' },
  { regex: /\.toMinutesPart\s*\(/, label: 'Duration.toMinutesPart() (Java 9+)' },
  { regex: /\.toSecondsPart\s*\(/, label: 'Duration.toSecondsPart() (Java 9+)' },
  { regex: /\.toMillisPart\s*\(/, label: 'Duration.toMillisPart() (Java 9+)' },
  { regex: /\.toNanosPart\s*\(/, label: 'Duration.toNanosPart() (Java 9+)' },
  { regex: /\.localizedBy\s*\(/, label: 'DateTimeFormatter.localizedBy() (Java 10+)' },
  { regex: /LocalDate\.EPOCH\b/, label: 'LocalDate.EPOCH (Java 9+)' },
  { regex: /\bvar\s+[a-zA-Z_]\w*\s*=/, label: 'var local inference (Java 10+)' }
]

function walk(dir) {
  const out = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) out.push(...walk(full))
    else if (entry.name.endsWith('.md')) out.push(full)
  }
  return out
}

const files = walk(contentDir)
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'j8dt-audit-'))
let compiled = 0
let ran = 0
let warnings = 0
let failures = 0

console.log(`Auditing ${files.length} Markdown documentation files...`)

for (const file of files) {
  const rel = path.relative(process.cwd(), file)
  const text = fs.readFileSync(file, 'utf-8')
  const fenceRegex = /```java(?:\s*\[([^\]]+)\])?\s*\n([\s\S]*?)```/g
  let match

  while ((match = fenceRegex.exec(text)) !== null) {
    const label = match[1] || ''
    const code = match[2]

    // Check forbidden post-Java-8 APIs
    for (const rule of forbiddenPatterns) {
      if (rule.regex.test(code)) {
        console.error(`[FORBIDDEN] ${rel} (${label || 'snippet'}): uses ${rule.label}`)
        failures++
      }
    }

    // Compile complete public classes with javac --release 8
    const classMatch = code.match(/public\s+class\s+([A-Za-z_][A-Za-z0-9_]*)\s*\{/)
    if (classMatch) {
      const className = classMatch[1]
      const javaFile = path.join(tmpDir, `${className}.java`)
      fs.writeFileSync(javaFile, code, 'utf-8')
      try {
        execFileSync('javac', ['--release', '8', javaFile], { stdio: 'pipe' })
        compiled++
        if (/\bpublic\s+static\s+void\s+main\s*\(/.test(code)) {
          try {
            const stdout = execFileSync('java', ['-cp', tmpDir, className], { encoding: 'utf-8', stdio: 'pipe' })
            ran++
            // Print mismatch notice if an output block immediately follows (ignoring dynamic zone counts/times)
            const after = text.slice(fenceRegex.lastIndex, fenceRegex.lastIndex + 900)
            const outMatch = after.match(/^[\s]*::: output\s*\n```text\n([\s\S]*?)```\s*\n:::/)
            if (outMatch) {
              const expected = outMatch[1].replace(/\r\n/g, '\n').trim()
              const actual = stdout.replace(/\r\n/g, '\n').trim()
              if (expected !== actual) {
                console.warn(`[OUTPUT DIFF] ${rel} (${className}):\n  EXPECTED:\n${expected}\n  ACTUAL:\n${actual}`)
                warnings++
              }
            }
          } catch (runErr) {
            console.error(`[RUN ERROR] ${rel} (${className}): ${runErr.message}`)
            failures++
          }
        }
      } catch (err) {
        const stderr = err.stderr ? err.stderr.toString() : err.message
        console.error(`[JAVAC 8 ERROR] ${rel} (${className}):\n${stderr}`)
        failures++
      }
    }
  }
}

fs.rmSync(tmpDir, { recursive: true, force: true })
console.log(`\nDone! Compiled under JDK --release 8: ${compiled}, Executed: ${ran}, Output diffs: ${warnings}, Failures: ${failures}`)
if (failures > 0) process.exit(1)
