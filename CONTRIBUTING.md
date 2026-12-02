# Guía de contribución — Atomic & Conventional Commits

Este repositorio exige **Atomic Commits** y **Conventional Commits** para mantener un historial limpio, reversible y generar notas de release automáticamente en español.

## Configuración automática

Al ejecutar `pnpm install` (o `pnpm prepare`), se configuran automáticamente los hooks locales y la plantilla de mensajes:

- `core.hooksPath = .githooks`
- `commit.template = .gitmessage`

## Formato de mensaje (`commit-msg`)

```text
<tipo>(<alcance opcional>): <descripción corta en imperativo>
```

| Tipo | Cuándo usarlo | Sección en GitHub Release |
| :--- | :--- | :--- |
| `feat` | Nuevo componente, layout, slot o prop | Nuevas funcionalidades |
| `fix` | Corrección de bug o vulnerabilidad | Correcciones |
| `style` | Cambios visuales, tokens CSS, print o layout | Estilos y diseño |
| `refactor` | Reestructuración interna sin cambiar comportamiento | Refactorización |
| `perf` | Mejoras de rendimiento | Rendimiento |
| `docs` | Cambios en `README.md`, `example.md` o guías | Documentación |
| `ci` / `build` / `chore` | Workflows, hooks, tooling o dependencias | Mantenimiento y CI |

Reglas:
- Máximo 72 caracteres en la primera línea.
- Sin punto final en el encabezado.
- Alcance en minúsculas y guiones (ej. `layouts`, `badges`, `print`, `deps`, `release`).

## Reglas de Atomic Commits (`pre-commit`)

El hook `.githooks/pre-commit` valida con `scripts/check-atomic-commit.mjs --staged`:

1. **Un cambio lógico por commit**: evita mezclar áreas no relacionadas en el mismo staging (por ejemplo, `layouts/` + `.github/` o `pnpm-lock.yaml` + `styles/`).
2. **Tamaño acotado**: máximo 10 archivos por commit.
3. **Excepción controlada**: si un refactor masivo es inevitable, puedes ejecutar `ATOMIC_SKIP=1 git commit ...`.

## Validación manual

```bash
pnpm lint:commits
node scripts/check-atomic-commit.mjs --range HEAD~5..HEAD
```
