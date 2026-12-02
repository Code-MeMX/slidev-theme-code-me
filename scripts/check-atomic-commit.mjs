#!/usr/bin/env node
import { execSync } from 'node:child_process'
import { readFileSync } from 'node:fs'

const ALLOWED_TYPES = [
  'feat',
  'fix',
  'style',
  'refactor',
  'docs',
  'chore',
  'perf',
  'test',
  'build',
  'ci',
  'revert',
]

const COMMIT_HEADER_RE = new RegExp(
  `^(${ALLOWED_TYPES.join('|')})(?:\\(([a-z0-9-]+)\\))?(!)?: ([^\\s].*)$`,
)

const MAX_HEADER_LEN = 72
const MAX_STAGED_FILES = 10

function classifyArea(file) {
  if (file === 'pnpm-lock.yaml' || file === 'pnpm-workspace.yaml') return 'deps'
  if (file.startsWith('.github/')) return 'ci'
  if (file.startsWith('.githooks/') || file === '.gitmessage' || file.startsWith('scripts/')) return 'tooling'
  if (file.startsWith('layouts/')) return 'layouts'
  if (file.startsWith('components/')) return 'components'
  if (file.startsWith('styles/')) return 'styles'
  if (file === 'global-bottom.vue' || file === 'uno.config.ts') return 'theme-core'
  if (file.endsWith('.md')) return 'docs'
  if (file === 'package.json') return 'manifest'
  return 'other'
}

// Allowed natural pairings within a single atomic commit
const ALLOWED_MIXED_SETS = [
  new Set(['components', 'styles']),
  new Set(['layouts', 'styles']),
  new Set(['theme-core', 'styles']),
  new Set(['tooling', 'ci']),
  new Set(['tooling', 'manifest']),
  new Set(['tooling', 'docs']),
  new Set(['tooling', 'manifest', 'docs']),
  new Set(['deps', 'manifest']),
  new Set(['ci', 'docs']),
]

function isAllowedAreaMix(areas) {
  if (areas.size <= 1) return true
  for (const allowed of ALLOWED_MIXED_SETS) {
    let subset = true
    for (const a of areas) {
      if (!allowed.has(a)) {
        subset = false
        break
      }
    }
    if (subset) return true
  }
  return false
}

function validateHeader(rawMessage) {
  const firstLine = rawMessage
    .split(/\r?\n/)
    .map(l => l.trim())
    .find(l => l.length > 0 && !l.startsWith('#'))

  if (!firstLine) {
    return ['El mensaje de commit está vacío.']
  }

  if (/^(Merge |Revert ")/.test(firstLine)) {
    return []
  }

  const errors = []
  const match = COMMIT_HEADER_RE.exec(firstLine)

  if (!match) {
    errors.push(
      `Formato inválido: "${firstLine}"`,
      `Usa Conventional Commits: <tipo>(<alcance opcional>): <descripción corta>`,
      `Tipos permitidos: ${ALLOWED_TYPES.join(', ')}`,
    )
    return errors
  }

  const [, , , , subject] = match

  if (firstLine.length > MAX_HEADER_LEN) {
    errors.push(
      `El encabezado supera ${MAX_HEADER_LEN} caracteres (${firstLine.length}): "${firstLine}"`,
    )
  }

  if (subject.endsWith('.')) {
    errors.push('No termines el encabezado del commit con punto final.')
  }

  return errors
}

function validateStaged() {
  if (process.env.ATOMIC_SKIP === '1') return []

  const output = execSync('git diff --cached --name-only --diff-filter=ACMRD', {
    encoding: 'utf8',
  }).trim()

  if (!output) return []

  const files = output.split(/\r?\n/).filter(Boolean)
  const errors = []

  if (files.length > MAX_STAGED_FILES) {
    errors.push(
      `Commit demasiado grande (${files.length} archivos; límite atómico: ${MAX_STAGED_FILES}).`,
      'Divide los cambios en commits atómicos más pequeños o usa ATOMIC_SKIP=1 si es un refactor inevitable.',
    )
  }

  const areas = new Set(files.map(classifyArea))
  if (!isAllowedAreaMix(areas)) {
    errors.push(
      `Se detectaron áreas distintas mezcladas en el mismo commit: ${[...areas].join(', ')}.`,
      'Separa cada cambio lógico en un commit independiente (o usa ATOMIC_SKIP=1 para omitir esta regla).',
    )
  }

  return errors
}

function validateRange(range) {
  const log = execSync(`git log --format=%H%x1f%s ${range}`, {
    encoding: 'utf8',
  }).trim()

  if (!log) return []

  const errors = []
  for (const line of log.split(/\r?\n/)) {
    const [hash, subject] = line.split('\x1f')
    const errs = validateHeader(subject || '')
    if (errs.length > 0) {
      errors.push(`Commit ${hash.slice(0, 7)}: ${errs.join(' ')}`)
    }
  }
  return errors
}

const args = process.argv.slice(2)
let errors = []

if (args[0] === '--msg' && args[1]) {
  const content = readFileSync(args[1], 'utf8')
  errors = validateHeader(content)
} else if (args[0] === '--staged') {
  errors = validateStaged()
} else if (args[0] === '--range' && args[1]) {
  errors = validateRange(args[1])
} else {
  console.error('Uso: node scripts/check-atomic-commit.mjs [--msg <archivo> | --staged | --range <base..head>]')
  process.exit(2)
}

if (errors.length > 0) {
  console.error('\n✖ Validación de Atomic / Conventional Commits falló:\n')
  for (const err of errors) {
    console.error(`  - ${err}`)
  }
  console.error('')
  process.exit(1)
}
