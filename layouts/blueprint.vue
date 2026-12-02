<script setup lang="ts">
withDefaults(defineProps<{
  spec?: string
  coords?: string
}>(), {
  spec: 'BLUEPRINT // ARCHITECTURE_SPEC',
  coords: '(X:12, Y:43)',
})
</script>

<template>
  <div class="slidev-layout cm-blueprint">
    <div class="cm-bp-frame">
      <div class="cm-bp-header">
        <span class="cm-bp-spec">{{ spec }}</span>
        <span class="cm-bp-coords">{{ coords }} · SCALE 1:1</span>
      </div>

      <div class="cm-bp-body">
        <div class="cm-bp-inner">
          <slot />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cm-blueprint {
  display: flex;
  flex-direction: column;
  padding: 1.1rem 2.75rem calc(28px + var(--cm-content-pb, 1.1rem) + var(--cm-footnote-offset, 0px)) 2.75rem;
}

.cm-bp-frame {
  z-index: 2;
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px dashed var(--cm-accent-border);
  border-radius: 0.75rem;
  background: var(--cm-surface);
  padding: 0.85rem 1.4rem 1rem 1.4rem;
}

.cm-bp-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 0.5rem;
  margin-bottom: 0.65rem;
  border-bottom: 1px solid var(--cm-border-color);
  font-family: var(--cm-font-mono);
  font-size: 0.74rem;
  letter-spacing: 0.08em;
  flex-shrink: 0;
}

.cm-bp-spec {
  color: var(--cm-accent);
  font-weight: 800;
}

.cm-bp-coords {
  color: var(--cm-ink-muted);
}

.cm-bp-body {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  overflow-x: hidden;
}

.cm-bp-inner {
  width: 100%;
  margin-top: auto;
  margin-bottom: auto;
  display: flex;
  flex-direction: column;
  justify-content: center;
  text-align: left;
}

.cm-bp-inner :deep(h1) {
  font-size: 1.85rem;
  margin-bottom: 0.35rem;
}

.cm-bp-inner :deep(p) {
  font-size: 0.94rem;
  margin-bottom: 0.55rem;
}

.cm-bp-inner :deep(.mermaid) {
  flex: 1 1 auto;
  min-height: 120px;
  max-height: 215px;
  padding: 0.5rem 0.85rem;
}

.cm-bp-inner :deep(.mermaid svg) {
  max-height: 195px;
  max-width: 100%;
  width: auto !important;
  height: auto !important;
}
</style>
