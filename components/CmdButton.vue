<script setup lang="ts">
withDefaults(defineProps<{
  variant?: 'primary' | 'ghost' | 'pink' | 'cyan' | 'green'
  href?: string
}>(), {
  variant: 'primary',
})
</script>

<template>
  <component
    :is="href ? 'a' : 'span'"
    :href="href"
    :target="href ? '_blank' : undefined"
    :rel="href ? 'noopener noreferrer' : undefined"
    class="cm-cmd-btn"
    :class="`cm-cmd-btn--${variant}`"
  >
    <span class="cm-cmd-bracket" aria-hidden="true">[</span>
    <span><slot /></span>
    <span class="cm-cmd-bracket" aria-hidden="true">]</span>
  </component>
</template>

<style scoped>
.cm-cmd-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  padding: 0.6rem 1.15rem;
  font-family: var(--cm-font-mono);
  font-size: 0.84rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  line-height: 1.1;
  text-decoration: none !important;
  border-radius: 6px;
  border: 1px solid transparent;
  white-space: nowrap;
  box-shadow: none;
  transition: transform 0.18s ease, background-color 0.18s ease, border-color 0.18s ease;
}

.cm-cmd-btn:hover {
  transform: translateY(-1px);
}

.cm-cmd-bracket {
  opacity: 0.72;
}

.cm-cmd-btn--primary {
  background-color: var(--cm-accent);
  color: var(--cm-accent-ink) !important;
  border-color: var(--cm-accent);
}

.cm-cmd-btn--primary:hover {
  filter: brightness(1.06);
}

.cm-cmd-btn--ghost {
  background-color: var(--cm-accent-soft);
  color: var(--cm-accent) !important;
  border-color: var(--cm-accent-border);
}

.cm-cmd-btn--ghost:hover {
  border-color: var(--cm-accent);
}

.cm-cmd-btn--pink {
  background-color: var(--cm-rosa-ajolote);
  color: var(--cm-obsidiana) !important;
  border-color: var(--cm-rosa-ajolote);
}

.cm-cmd-btn--pink:hover {
  background-color: var(--cm-rosa-light);
}

.cm-cmd-btn--cyan {
  background-color: var(--cm-cyan-electrico);
  color: var(--cm-obsidiana) !important;
  border-color: var(--cm-cyan-electrico);
}

.cm-cmd-btn--cyan:hover {
  filter: brightness(1.06);
}

.cm-cmd-btn--green {
  background-color: var(--cm-verde-terminal);
  color: var(--cm-obsidiana) !important;
  border-color: var(--cm-verde-terminal);
}

.cm-cmd-btn--green:hover {
  filter: brightness(1.06);
}

:global(html.print) .cm-cmd-btn,
:global(html.print) .cm-cmd-btn--primary,
:global(html.print) .cm-cmd-btn--ghost,
:global(html.print) .cm-cmd-btn--pink,
:global(html.print) .cm-cmd-btn--cyan,
:global(html.print) .cm-cmd-btn--green {
  background: transparent !important;
  background-color: transparent !important;
  color: var(--cm-accent) !important;
  border: 1px solid var(--cm-accent-border) !important;
  box-shadow: none !important;
  transition: none !important;
  filter: none !important;
  padding: 0.6rem 1.15rem !important;
  font-size: 0.84rem !important;
  font-weight: 700 !important;
  letter-spacing: 0.06em !important;
}

@media print {
  .cm-cmd-btn,
  .cm-cmd-btn--primary,
  .cm-cmd-btn--ghost,
  .cm-cmd-btn--pink,
  .cm-cmd-btn--cyan,
  .cm-cmd-btn--green {
    background: transparent !important;
    background-color: transparent !important;
    color: var(--cm-accent) !important;
    border: 1px solid var(--cm-accent-border) !important;
    box-shadow: none !important;
    transition: none !important;
    filter: none !important;
    padding: 0.6rem 1.15rem !important;
    font-size: 0.84rem !important;
    font-weight: 700 !important;
    letter-spacing: 0.06em !important;
  }
}
</style>
