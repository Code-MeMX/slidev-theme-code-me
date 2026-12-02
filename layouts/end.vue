<script setup lang="ts">
withDefaults(defineProps<{
  status?: string
  tagline?: string
  showWeave?: boolean
}>(), {
  status: '>_ EXIT 0 · COMPILATION SUCCESS',
  tagline: 'REGENERA TU FUTURO.',
  showWeave: true,
})
</script>

<template>
  <div class="slidev-layout cm-end">
    <div class="cm-end-center">
      <CodeMeLogo variant="master" :width="168" compact />
      <span class="cm-accent-pill">{{ status }}</span>
      <div class="cm-end-slot">
        <slot>
          <h1>{{ tagline }}</h1>
        </slot>
      </div>
    </div>

    <div v-if="showWeave" class="cm-end-weave">
      <PixelWeave :height="8" :opacity="0.9" />
    </div>
  </div>
</template>

<style scoped>
.cm-end {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  text-align: center;
  padding: 2rem 2.75rem 1.35rem 2.75rem;
}

.cm-end-center {
  position: relative;
  z-index: 2;
  flex: 1;
  width: 100%;
  max-width: 920px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.7rem;
}

.cm-end-slot {
  width: 100%;
}

.cm-end-slot :deep(h1) {
  font-size: 2.85rem;
  font-weight: 900;
  margin-bottom: 0.5rem;
}

.cm-end-slot :deep(p) {
  font-size: 1.05rem;
  color: var(--cm-ink-secondary);
  margin-bottom: 0.75rem;
}

.cm-end-weave {
  position: relative;
  z-index: 2;
  width: 100%;
  flex-shrink: 0;
}
</style>
