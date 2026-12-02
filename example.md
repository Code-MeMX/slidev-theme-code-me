---
theme: ./
title: "CODE-ME — Sistema de Presentaciones Slidev"
info: |
  Tema oficial de Slidev para CODE-ME.
  Tokens adaptativos Dark/Light, acento único por slide, centrado vertical y PDF limpio.
layout: cover
class: cm-dark cm-accent-cyan
tag: ">_ THEME // v2.0"
author: "CODE-ME STUDIO_"
event: "docs.code-me.club"
date: "2026"
---

# REGENERA TU FUTURO.

## Sistema de presentaciones Slidev · Adaptive Dark & Light

De usuarios pasivos a creadores con acceso *root*: presentaciones con alternancia Dark/Light, centrado vertical nativo y exportación PDF lista para distribución.

---
layout: default
class: cm-light cm-accent-cyan
tab: 01_adaptive_tokens.md
badge: "LIGHT · CYAN"
---

::header::

<span class="cm-accent-pill mb-2">DESIGN SYSTEM // ADAPTIVE TOKENS</span>

# Modo Claro + Acento Único por Slide

::default::

El tema alterna `.cm-dark` y `.cm-light` con acentos calibrados a contraste *WCAG AA* (`--cm-accent`, `--cm-accent-soft`, `--cm-accent-border` y `--cm-accent-ink`).

<div class="grid grid-cols-3 gap-4 mt-4">
  <div class="cm-bento p-3.5 cm-bento-t">
    <div class="flex items-center justify-between mb-1.5">
      <span class="font-mono text-xs font-700 cm-accent-text">01 // DARK</span>
      <span class="cm-chip-light">#0A0F1E</span>
    </div>
    <p class="!text-sm !mb-0">Superficies <code>#131C31</code>, bordes <code>#1E293B</code> y neones láser.</p>
  </div>

  <div class="cm-bento p-3.5 cm-bento-t">
    <div class="flex items-center justify-between mb-1.5">
      <span class="font-mono text-xs font-700 cm-accent-text">02 // LIGHT</span>
      <span class="cm-chip-light cm-chip-accent">WCAG AA</span>
    </div>
    <p class="!text-sm !mb-0">Lienzo <code>#FFFFFF</code>, superficie <code>#F8FAFC</code> y tintas Slate legibles.</p>
  </div>

  <div class="cm-bento p-3.5 cm-bento-t">
    <div class="flex items-center justify-between mb-1.5">
      <span class="font-mono text-xs font-700 cm-accent-text">03 // CENTRADO</span>
      <span class="cm-chip-light">TEXT-LEFT</span>
    </div>
    <p class="!text-sm !mb-0">Cuerpo centrado verticalmente entre header y barra inferior.</p>
  </div>
</div>

<div class="cm-callout-light mt-4">
  <strong>// REGLA VISUAL:</strong>
  <span>Un solo acento por slide evita fatiga cromática y mejora la legibilidad en proyector y PDF.</span>
</div>

<TermFootnote
  theme="light"
  :items="[
    { term: 'WCAG AA', def: 'Ratio mínimo 4.5:1 para texto normal' },
    { term: 'Bento', def: 'Tarjetas modulares con borde sutil 1px y acento focal' }
  ]"
/>

---
layout: two-cols
class: cm-light cm-accent-magenta
tab: 02_paleta_adaptativa.css
badge: "LIGHT · MAGENTA"
ratio: 50-50
---

::header::

# Tablas Limpias y CTAs Homologados

::default::

Paleta adaptativa que preserva identidad CODE-ME en pantalla e impresión.

| Modo | Lienzo | Acento Magenta |
| :--- | :--- | :--- |
| `.cm-dark` | `#0A0F1E` | `#FF2A85` |
| `.cm-light` | `#FFFFFF` | `#BE185D` |
| Impresión PDF | Limpio | Outline unificado |

::right::

### Variantes de `<CmdButton />`

En pantalla distinguimos acción principal (`primary`) y secundaria (`ghost`); en `@media print` y `html.print` ambos adoptan exactamente el mismo estilo *outline*.

<div class="flex flex-wrap gap-3 my-4">
  <CmdButton variant="primary">/AGENDAR_DEMO</CmdButton>
  <CmdButton variant="ghost">/VER_TEMARIO</CmdButton>
</div>

<div class="cm-bento-white cm-bento-l text-sm">
  <strong>Zero colisiones:</strong> <code>.cm-two-cols-wrap</code> reserva espacio inferior para <code>&lt;TermFootnote /&gt;</code> y la barra de estado de <code>26px</code>.
</div>

<TermFootnote
  theme="light"
  :items="[
    { term: 'CTA', def: 'Call to Action estilo comando terminal' },
    { term: 'html.print', def: 'Clase inyectada por Slidev al exportar PDF' }
  ]"
/>

---
layout: section
class: cm-dark cm-accent-magenta
module: "// MODULE_02 · CÓDIGO & ARQUITECTURA"
accent: magenta
---

# TIRA ESE COMMIT SIN MIEDO AL BUG.

Live coding con resaltado Shiki `code-me-dark` y framing minimalista sin ruido visual.

---
layout: code-focus
class: cm-dark cm-accent-cyan
tab: 03_live_coding.md
file: bitxo_reboot.ts
status: ok
statusText: "200 OK"
mode: "MODE: MAKER_MENTALITY"
---

# Live Coding en Modo IDE

Aprender a programar requiere espacios seguros para experimentar, romper y desplegar (*BETA is beautiful*).

- **Saira** en titulares `UPPERCASE`
- **Montserrat** en párrafos (`lh >= 1.6`)
- **JetBrains Mono** con ligaduras activas

<div class="mt-4">
  <BitxoStatus status="ok">
    Tests en verde · Listo para desplegar.
  </BitxoStatus>
</div>

::code::

```ts {all|3-5|7-11}
type GillLed = '#00E676' | '#00E5FF' | '#FF2A85'

interface Student {
  handle: string
  level: 'NPC' | 'ADMIN_ROOT'
}

export function compileFuture(student: Student): GillLed {
  console.log(`>_ EXEC: reboot(${student.handle})`)
  student.level = 'ADMIN_ROOT'
  return '#00E676' // 200 OK · ReBoot completo
}
```

---
layout: blueprint
class: cm-dark cm-accent-green
spec: "BLUEPRINT // PROTOCOLO_REBOOT"
coords: "(X:12, Y:43)"
mode: "MODE: BLUEPRINT"
---

# Arquitectura de Aprendizaje · Modo Blueprint

Wireframes técnicos sobre retícula sutil para diagramas de flujo, lógica `If/Else` y roadmaps.

```mermaid {scale: 0.92}
flowchart LR
  A[">_ IDEA / RETO"] --> B["ESCRIBIR CÓDIGO"]
  B --> C{"¿HAY BUG?"}
  C -- "SÍ · ITERAR" --> D["BITXO DEBUG (!)"]
  D --> B
  C -- "NO · 200 OK" --> E["DEPLOY v2.0"]
```

<div class="grid grid-cols-3 gap-3 mt-3 shrink-0">
  <BitxoStatus status="standby">Esperando input en consola</BitxoStatus>
  <BitxoStatus status="thinking">Analizando stack trace</BitxoStatus>
  <BitxoStatus status="ok">Compilación exitosa</BitxoStatus>
</div>

---
layout: default
class: cm-dark cm-accent-green
tab: 04_bento_dark.vue
badge: "DARK · GREEN"
---

# Bento Dark + Glosario Anclado

Utilidades `.cm-bento-dark`, `.cm-accent-pill-solid` y `<TermFootnote theme="dark" />` listas sin CSS duplicado por presentación.

<div class="grid grid-cols-3 gap-4 mt-4">
  <div class="cm-bento-dark cm-bento-l">
    <div class="flex items-center gap-2 font-mono text-sm font-700 cm-accent-text mb-1.5">
      <ph-sparkle-bold class="text-xl asset-glow-cyan" />
      <span>UPGRADE MENTAL</span>
    </div>
    <p class="!text-sm !mb-0 text-[#94A3B8]">Acento único coordinado con bordes, badges y código inline.</p>
  </div>

  <div class="cm-bento-dark cm-bento-l">
    <div class="flex items-center gap-2 font-mono text-sm font-700 cm-accent-text mb-1.5">
      <ph-bug-bold class="text-xl asset-glow-pink" />
      <span>DEBUG ACTIVO</span>
    </div>
    <p class="!text-sm !mb-0 text-[#94A3B8]">Glows de pantalla desactivados automáticamente en modo PDF.</p>
  </div>

  <div class="cm-bento-dark cm-bento-l">
    <div class="flex items-center gap-2 font-mono text-sm font-700 cm-accent-text mb-1.5">
      <ph-lock-key-bold class="text-xl asset-glow-green" />
      <span>PRINT READY</span>
    </div>
    <p class="!text-sm !mb-0 text-[#94A3B8]">Tarjetas protegidas con <code>break-inside: avoid</code>.</p>
  </div>
</div>

<TermFootnote
  theme="dark"
  :items="[
    { term: 'Pin 36px', def: 'Glosario despejado 8px sobre la barra inferior de 28px' },
    { term: 'Zero-dup', def: 'Estilos centralizados en @code-memx/slidev-theme-code-me' }
  ]"
/>

---
layout: statement
class: cm-dark cm-accent-cyan
eyebrow: ">_ MANIFIESTO · IMPACTO SOCIAL"
---

# HACKEA LA DESIGUALDAD.

Convertir a niñas, niños y jóvenes de usuarios pasivos en arquitectos de software que compilan un nuevo México.

---
layout: quote
class: cm-light cm-accent-magenta
author: "CODE-ME // MANIFIESTO"
role: "MODE: OPEN_SOURCE_MINDSET"
tag: "LIGHT QUOTE"
---

Un bug no te detiene: te muestra exactamente dónde mejorar tu siguiente versión. En CODE-ME nadie aprende solo; tiramos código en equipo.

---
layout: end
class: cm-dark cm-accent-cyan
status: ">_ EXIT 0 · COMPILATION SUCCESS"
---

# TU SUPERPODER ES EL CÓDIGO.

Documentación oficial en [docs.code-me.club](https://docs.code-me.club)

<div class="flex items-center justify-center gap-4 mt-3">
  <CmdButton variant="primary" href="https://docs.code-me.club">/OPEN_DOCS</CmdButton>
  <CmdButton variant="ghost" href="https://github.com/Code-MeMX/Brand">/BRAND_REPO</CmdButton>
</div>
