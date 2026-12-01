<script setup lang="ts">
withDefaults(defineProps<{
  eyebrow?: string
  accent?: 'cyan' | 'magenta' | 'pink' | 'green'
}>(), {
  accent: undefined,
})
</script>

<template>
  <div class="slidev-layout cm-statement" :class="accent ? `cm-statement--${accent}` : undefined">
    <div class="cm-stmt-inner">
      <div v-if="eyebrow" class="cm-stmt-eyebrow">{{ eyebrow }}</div>
      <div class="cm-stmt-content">
        <slot />
      </div>
    </div>
  </div>
</template>

<style scoped>
.cm-statement {
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 2.5rem 4rem 3.5rem 4rem;
}

.cm-stmt-inner {
  position: relative;
  z-index: 2;
  max-width: 820px;
}

.cm-stmt-eyebrow {
  display: inline-block;
  font-family: var(--cm-font-mono);
  font-size: 0.84rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--cm-accent);
  margin-bottom: 1rem;
  padding: 0.25rem 0.75rem;
  border: 1px solid var(--cm-accent-border);
  border-radius: 4px;
  background: var(--cm-accent-soft);
}

.cm-statement--pink .cm-stmt-eyebrow,
.cm-statement--magenta .cm-stmt-eyebrow {
  color: var(--cm-rosa-ajolote);
  border-color: var(--cm-dark-magenta-border);
  background: var(--cm-dark-magenta-soft);
}

.cm-statement--green .cm-stmt-eyebrow {
  color: var(--cm-verde-terminal);
  border-color: var(--cm-dark-green-border);
  background: var(--cm-dark-green-soft);
}

.cm-stmt-content :deep(h1) {
  font-size: 3.35rem;
  font-weight: 900;
  line-height: 1.08;
  margin-bottom: 1rem;
}

.cm-stmt-content :deep(p) {
  font-size: 1.2rem;
  color: var(--cm-ink-secondary);
  max-width: 680px;
  margin-left: auto;
  margin-right: auto;
}
</style>
