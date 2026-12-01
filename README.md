# `@code-memx/slidev-theme-code-me`

Tema oficial de presentaciones para **[Slidev](https://sli.dev)** diseñado para **CODE-ME**, con soporte nativo para alternancia **Dark / Light Mode**, acento único por slide con contraste WCAG, centrado vertical nativo, glosario `<TermFootnote />` y exportación PDF optimizada.

## Características principales

- **Tokens adaptativos Dark / Light Mode** (`styles/tokens.css` y `styles/base.css`):
  - **Dark Mode** (`.cm-dark`, por defecto): fondo `#0A0F1E`, profundo `#070B16`, superficie `#131C31`, borde `#1E293B` y neones láser `#00E5FF`, `#FF2A85`, `#00E676`.
  - **Light Mode** (`.cm-light`): fondo `#FFFFFF`, superficie `#F8FAFC`, borde `#E2E8F0`, tintas `#0F172A`, `#334155`, `#64748B` y acentos con contraste WCAG AA (`#0369A1`, `#BE185D`, `#047857`).
  - **Acento único por slide**: combina `.cm-dark` o `.cm-light` con `.cm-accent-cyan`, `.cm-accent-magenta` o `.cm-accent-green` en el frontmatter (`class:`) para resolver `--cm-accent`, `--cm-accent-soft`, `--cm-accent-border` y `--cm-accent-ink`.
- **Framing limpio y centrado vertical nativo**:
  - `.cm-window-bar` minimalista (`34px`, padding `0 2.75rem`) adaptable a `.cm-light` y `.cm-dark`, sin controles falsos de ventana ni ruido visual (retícula `.cm-bg-grid` sutil al `0.35`).
  - Centrado vertical nativo del cuerpo principal conservando `text-left` en contenido, Bento, tablas y diagramas (y centrado completo en `statement` / `end`).
- **Barra inferior decorativa (`global-bottom.vue`)**:
  - `.cm-status-bar` (`26px`, `#0A0F1E`, borde `#1E293B`, `10.5px`, padding `0 2.75rem`) visible en todos los layouts excepto `cover` y `end` (configurable con `hideStatusBar`).
  - Pista de progreso `.cm-progress-track` de `2px` en `#00E5FF` sin `box-shadow`.
- **Glosario `<TermFootnote />`** (`// GLOSARIO`): posicionado de forma fija a `bottom: 36px` (`8px` despejado sobre la barra inferior de `28px`), sin colisiones con el contenido ni la barra.
- **Exportación PDF / Impresión (`@media print` y `html.print`)**:
  - Homologación total de CTAs: `.cm-cmd-btn--primary` y variantes sólidas (`--pink`, `--cyan`, `--green`) adoptan exactamente el mismo estilo *outline* que `.cm-cmd-btn--ghost` (`background: transparent`, `color: var(--cm-accent)`, `border: 1px solid var(--cm-accent-border)`, sin sombras ni transiciones).
  - Limpieza automática de `box-shadow`, filtros `.asset-glow-*` y `break-inside: avoid` en tablas, `.grid`, tarjetas Bento y callouts.

## Uso rápido

### Desarrollo local del tema

```bash
pnpm install
pnpm dev
```

### Usar en otra presentación Slidev (GitHub Packages)

Configura el registro en `.npmrc` e instala el tema:

```ini
@code-memx:registry=https://npm.pkg.github.com
```

```bash
pnpm add @code-memx/slidev-theme-code-me
```

### Clases de modo y acento por slide

Usa `class:` en el frontmatter de cada slide para alternar tema y acento:

```yaml
---
layout: default
class: cm-light cm-accent-magenta
tab: 02_propuesta.md
badge: "LIGHT MODE"
---
```

| Clase | Efecto |
| :--- | :--- |
| `.cm-dark` | Lienzo oscuro `#0A0F1E`, superficies `#131C31`, bordes `#1E293B` |
| `.cm-light` | Lienzo claro `#FFFFFF`, superficies `#F8FAFC`, bordes `#E2E8F0`, tablas limpias |
| `.cm-accent-cyan` | Acento Cyan (`#00E5FF` dark / `#0369A1` light) |
| `.cm-accent-magenta` | Acento Magenta (`#FF2A85` dark / `#BE185D` light) |
| `.cm-accent-green` | Acento Verde (`#00E676` dark / `#047857` light) |

## Clases utilitarias incluidas

- **Bento**: `.cm-bento`, `.cm-bento-white`, `.cm-bento-dark`, `.cm-bento-l` (borde acento izquierdo), `.cm-bento-t` (borde acento superior).
- **Acento y chips**: `.cm-accent-text`, `.cm-accent-pill`, `.cm-accent-pill-solid`, `.cm-chip-light`, `.cm-chip-accent`, `.cm-callout-light`.
- **Escenario Bitxo**: `.cm-bitxo-stage-dark`, `.cm-bitxo-stage-light`, `.cm-bitxo-img`.

## Layouts incluidos

| Layout | Uso | Props / Slots principales |
| :--- | :--- | :--- |
| `cover` | Portada Hero con logo `CodeMeLogo` y `PixelWeave` | `background`, `tag`, `author`, `event`, `date`, `showWeave` |
| `default` | Slide estándar con `.cm-window-bar`, slot opcional `::header::` y cuerpo centrado verticalmente (`text-left`) | `tab`, `badge`, `badgeVariant`, `hideWindowBar`, `::header::` |
| `two-cols` | Dos columnas con `align-items: stretch`, centrado vertical independiente y divisor adaptable | `tab`, `badge`, `ratio` (`50-50`\|`40-60`\|`60-40`), `divider`, `::header::`, `::right::` |
| `section` | Separador de módulo con borde acento izquierdo | `module`, `accent`, `showWeave` |
| `code-focus` | Narrativa izquierda + `IdeWindow` derecha (`::code::`) | `tab`, `file`, `status`, `statusText`, `hideWindowBar` |
| `blueprint` | Marco técnico para diagramas Mermaid y arquitectura | `spec`, `coords` |
| `image-right` | Narrativa izquierda + imagen con esquinas HUD derecha | `image`, `alt`, `caption`, `tab`, `overlay`, `hideWindowBar` |
| `statement` | Manifiesto o cifra de alto impacto centrado | `eyebrow`, `accent` |
| `quote` | Cita editorial limpia con borde acento izquierdo | `author`, `role`, `tag` |
| `end` | Cierre centrado con logo oficial, pill de estado y CTAs | `status`, `tagline`, `showWeave` |

### Frontmatter global opcional por slide

- `mode`: etiqueta en barra inferior (default: `MODE: AXOLOTL`).
- `hideGrid: true`: oculta la retícula sutil `.cm-bg-grid`.
- `hideStatusBar: true | false`: controla visibilidad de `.cm-status-bar`.
- `wheelInvert: true`: invierte dirección de scroll/trackpad.

## Componentes globales

- `<TermFootnote :items="[{ term: 'WCAG', def: 'Estándar de contraste accesible' }]" theme="light|dark" :pinned="true" />` — Barra `// GLOSARIO` anclada a `bottom: 36px` (`8px` sobre la barra inferior de `28px`).
- `<CmdButton variant="primary|ghost|pink|cyan|green" href="...">/COMMAND</CmdButton>` — Botón CTA estilo terminal `[ /COMMAND ]`. En impresión (`@media print` y `html.print`), todas las variantes se homologan a estilo *outline* limpio.
- `<CodeMeLogo variant="master|token|ink" :width="168" compact />` — Logotipo oficial CODE-ME.
- `<IdeWindow title="app.ts" status="ok|info|warn|error" status-text="200 OK">` — Ventana de código.
- `<NeonBadge variant="pink|cyan|green|outline-cyan|outline-pink" size="sm|md">` — Etiquetas técnicas.
- `<CalloutBox type="info|success|warning|danger" title="...">` — Tarjeta destacada con borde semántico.
- `<MetricCard value="15:1" label="Contraste" hint="..." accent="cyan|pink|green" />` — Tarjeta de métricas.
- `<BitxoStatus status="ok|thinking|standby">Mensaje</BitxoStatus>` — Indicador de estado de Bitxo.
- `<PixelWeave :height="8" />` — Divisor decorativo 8-bit.

## Impresión y exportación PDF

Tanto en `@media print` como en el modo de exportación de Slidev (`html.print`):

- Oculta `.cm-progress-track`.
- Homologa `.cm-cmd-btn--primary`, `.cm-cmd-btn--ghost`, `.cm-cmd-btn--pink`, `.cm-cmd-btn--cyan` y `.cm-cmd-btn--green` al mismo estilo *outline* (`background: transparent`, `color: var(--cm-accent)`, `border: 1px solid var(--cm-accent-border)`, sin `box-shadow` ni `transition`).
- Elimina `box-shadow` en tarjetas Bento, callouts, citas, tablas, bloques de código y botones; elimina `filter` en `.asset-glow-*`.
- Aplica `break-inside: avoid` en tablas, `.grid`, tarjetas Bento y callouts.

## Scripts

```bash
pnpm dev            # Preview local con example.md
pnpm build          # Compila SPA estática en dist/
pnpm export         # Exporta PDF (requiere playwright-chromium)
```
