#!/usr/bin/env node
import { execSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'

const tag = process.env.TAG || 'v1.0.0'
const version = process.env.VERSION || tag.replace(/^v/, '')
const packageName = process.env.PACKAGE_NAME || '@code-memx/slidev-theme-code-me'
const repo = process.env.GITHUB_REPOSITORY || 'Code-MeMX/slidev-theme-code-me'
const outFile = process.argv[2]

const SECTIONS = [
  { key: 'feat', title: '### ✨ Nuevas funcionalidades', types: new Set(['feat']) },
  { key: 'fix', title: '### 🐛 Correcciones y seguridad', types: new Set(['fix']) },
  { key: 'style', title: '### 🎨 Estilos y diseño', types: new Set(['style']) },
  { key: 'refactor', title: '### ♻️ Refactorización', types: new Set(['refactor']) },
  { key: 'perf', title: '### ⚡ Rendimiento', types: new Set(['perf']) },
  { key: 'docs', title: '### 📚 Documentación', types: new Set(['docs']) },
  { key: 'maintenance', title: '### 🔧 Mantenimiento y CI', types: new Set(['ci', 'build', 'chore', 'test', 'revert']) },
  { key: 'other', title: '### 📝 Otros cambios', types: null },
]

function runGit(cmd) {
  try {
    return execSync(cmd, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()
  } catch {
    return ''
  }
}

function findPreviousTag() {
  const exact = runGit('git describe --tags --abbrev=0 HEAD^')
  if (exact && exact !== tag) return exact
  const tags = runGit('git tag --sort=-creatordate')
    .split(/\r?\n/)
    .map(t => t.trim())
    .filter(t => t && t !== tag)
  return tags[0] || ''
}

const prevTag = findPreviousTag()
const range = prevTag ? `${prevTag}..HEAD` : 'HEAD'
const rawLog = runGit(`git log --no-merges --format=%h%x1f%s ${range}`)

const grouped = new Map(SECTIONS.map(s => [s.key, []]))
const commitRe = /^([a-z]+)(?:\(([^)]+)\))?(!)?:\s*(.+)$/

for (const line of rawLog.split(/\r?\n/).filter(Boolean)) {
  const [hash, subject] = line.split('\x1f')
  if (!subject) continue
  const match = commitRe.exec(subject)
  if (match) {
    const [, type, scope, breaking, desc] = match
    const section = SECTIONS.find(s => s.types && s.types.has(type)) || SECTIONS[SECTIONS.length - 1]
    const prefix = scope ? `**${scope}**: ` : ''
    const breakingTag = breaking ? '**[CAMBIO INCOMPATIBLE]** ' : ''
    grouped.get(section.key).push(`- ${breakingTag}${prefix}${desc} (\`${hash}\`)`)
  } else {
    grouped.get('other').push(`- ${subject} (\`${hash}\`)`)
  }
}

const lines = [
  `## Paquete publicado`,
  '',
  `Se publicó \`${packageName}@${version}\` en **GitHub Packages**.`,
  '',
  '```bash',
  `pnpm add ${packageName}@${version}`,
  '```',
  '',
  '## Cambios en esta versión',
  '',
]

let hasEntries = false
for (const section of SECTIONS) {
  const items = grouped.get(section.key)
  if (items.length === 0) continue
  hasEntries = true
  lines.push(section.title, '', ...items, '')
}

if (!hasEntries) {
  lines.push('- Publicación de mantenimiento sin cambios funcionales registrados.', '')
}

if (prevTag) {
  lines.push(
    '---',
    '',
    `**Registro completo de cambios**: https://github.com/${repo}/compare/${prevTag}...${tag}`,
    '',
  )
}

const markdown = lines.join('\n')

if (outFile) {
  writeFileSync(outFile, markdown, 'utf8')
} else {
  process.stdout.write(markdown)
}
