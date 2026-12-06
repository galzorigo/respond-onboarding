// Fails if any component or screen styles use raw values instead of tokens.
// Run with `npm run check:tokens`. Raw values are only allowed in tokens/.
//
// Flags: hex colours, rgb()/hsl(), px values (except inside @media
// queries, where CSS variables do not work), and font-family declarations.

import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const dirs = ['components', 'screens']
const exts = ['.css', '.tsx']

const rules = [
  { name: 'hex colour', re: /#[0-9a-fA-F]{3,8}\b/ },
  { name: 'rgb/hsl colour', re: /\b(rgba?|hsla?)\(/ },
  { name: 'px value', re: /(?<![\w-])\d*\.?\d+px\b/ },
  { name: 'font-family', re: /font-family\s*:(?!\s*var\()/ },
]

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name)
    if (statSync(full).isDirectory()) return walk(full)
    return exts.some((e) => name.endsWith(e)) ? [full] : []
  })
}

const problems = []
for (const dir of dirs) {
  for (const file of walk(join(root, dir))) {
    const isTsx = file.endsWith('.tsx')
    readFileSync(file, 'utf8')
      .split('\n')
      .forEach((line, i) => {
        const trimmed = line.trim()
        if (trimmed.startsWith('@media') || trimmed.startsWith('//') || trimmed.startsWith('/*') || trimmed.startsWith('*')) return
        // In TSX only inline styles count. Icon size props are fine.
        if (isTsx && !/style=\{/.test(line)) return
        for (const rule of rules) {
          if (rule.re.test(line)) {
            problems.push(`${relative(root, file)}:${i + 1}  ${rule.name}  ${trimmed}`)
          }
        }
      })
  }
}

if (problems.length) {
  console.error(`Found ${problems.length} raw value(s). Use a token from tokens/tokens.css instead.\n`)
  console.error(problems.join('\n'))
  process.exit(1)
}
console.log('Tokens check passed. Components and screens use tokens only.')
