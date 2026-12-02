<script setup lang="ts">
withDefaults(defineProps<{
  tab?: string
  file?: string
  status?: 'ok' | 'info' | 'warn' | 'error'
  statusText?: string
  hideWindowBar?: boolean
}>(), {
  tab: 'live_coding.md',
  file: 'main.ts',
  status: 'ok',
  statusText: '200 OK',
  hideWindowBar: false,
})
</script>

<template>
  <div class="slidev-layout cm-code-focus">
    <header v-if="!hideWindowBar" class="cm-window-bar">
      <div class="cm-window-tabs">
        <div class="cm-window-tab">
          <span class="cm-tab-prefix">&gt;_</span>
          <span>{{ tab }}</span>
        </div>
      </div>
    </header>

    <div class="cm-cf-grid">
      <div class="cm-cf-narrative">
        <slot />
      </div>

      <div class="cm-cf-editor">
        <IdeWindow :title="file" :status="status" :status-text="statusText" padding="1rem 1.15rem">
          <slot name="code" />
        </IdeWindow>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cm-code-focus {
  display: flex;
  flex-direction: column;
  padding-bottom: calc(28px + var(--cm-footnote-offset, 0px));
}

.cm-window-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 34px;
  padding: 0 2.75rem;
  background: var(--cm-bg);
  border-bottom: 1px solid var(--cm-border-color);
  font-family: var(--cm-font-mono);
  font-size: 11px;
  flex-shrink: 0;
}

.cm-code-focus.cm-light .cm-window-bar {
  background: #F8FAFC;
  border-bottom-color: #E2E8F0;
}

.cm-code-focus.cm-dark .cm-window-bar {
  background: #0A0F1E;
  border-bottom-color: #1E293B;
}

.cm-window-tabs {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 100%;
}

.cm-window-tab {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 100%;
  padding: 0 2px;
  color: var(--cm-ink);
  font-weight: 700;
  letter-spacing: 0.04em;
  border-bottom: 2px solid var(--cm-accent);
}

.cm-tab-prefix {
  color: var(--cm-accent);
  font-weight: 800;
}

.cm-cf-grid {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 1fr 1.25fr;
  gap: 2rem;
  align-items: center;
  padding: 1.15rem 2.75rem var(--cm-content-pb, 1.15rem) 2.75rem;
  overflow-y: auto;
  overflow-x: hidden;
}

.cm-cf-narrative {
  text-align: left;
}

.cm-cf-narrative :deep(> :last-child),
.cm-cf-narrative :deep(> :has(+ .cm-footnote--pinned)) {
  margin-bottom: 0;
}

.cm-cf-narrative :deep(h1) {
  font-size: 2.05rem;
}

.cm-cf-editor {
  min-width: 0;
}
</style>
