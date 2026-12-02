#!/usr/bin/env node
import { execSync } from 'node:child_process'
import { existsSync } from 'node:fs'

if (!existsSync('.git')) {
  process.exit(0)
}

try {
  execSync('git config core.hooksPath .githooks', { stdio: 'ignore' })
  execSync('git config commit.template .gitmessage', { stdio: 'ignore' })
} catch {
  // No bloquear la instalación si git no está disponible o es solo lectura
}
