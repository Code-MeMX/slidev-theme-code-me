<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  module?: string
  accent?: 'cyan' | 'magenta' | 'pink' | 'green'
  showWeave?: boolean
}>(), {
  module: '// NEXT_MODULE',
  accent: undefined,
  showWeave: true,
})

const accentClass = computed(() => {
  if (!props.accent) return undefined
  const normalized = props.accent === 'pink' ? 'magenta' : props.accent
  return `cm-accent-${normalized}`
})
</script>

<template>
  <div class="slidev-layout cm-section" :class="accentClass">
    <div class="cm-section-inner">
      <div class="cm-section-eyebrow">{{ module }}</div>
      <div class="cm-section-content">
        <slot />
      </div>
      <div v-if="showWeave" class="cm-section-weave">
        <PixelWeave :height="8" :opacity="0.85" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.cm-section {
  display: flex;
  align-items: center;
  padding: 2.5rem 3.5rem calc(3.5rem + var(--cm-footnote-offset, 0px)) 3.5rem;
}

.cm-section-inner {
  z-index: 2;
  width: 100%;
  max-width: 820px;
  padding-left: 1.75rem;
  border-left: 4px solid var(--cm-accent);
  text-align: left;
}

.cm-section-eyebrow {
  font-family: var(--cm-font-mono);
  font-size: 0.88rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--cm-accent);
  margin-bottom: 0.65rem;
}

.cm-section-content :deep(h1) {
  font-size: 3.1rem;
  font-weight: 900;
  line-height: 1.08;
  margin-bottom: 0.75rem;
}

.cm-section-content :deep(p) {
  font-size: 1.15rem;
  color: var(--cm-ink-secondary);
  max-width: 640px;
}

.cm-section-weave {
  margin-top: 1.5rem;
  max-width: 360px;
}
</style>
