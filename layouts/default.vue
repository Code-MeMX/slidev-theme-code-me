<script setup lang="ts">
import { computed } from 'vue'
import { useNav } from '@slidev/client'

const props = defineProps<{
  tab?: string
  badge?: string
  badgeVariant?: 'pink' | 'cyan' | 'green' | 'outline-cyan' | 'outline-pink'
  hideWindowBar?: boolean
}>()

const { currentPage } = useNav()

const tabLabel = computed(() => {
  if (props.tab) return props.tab
  return `slide_${String(currentPage.value).padStart(2, '0')}.md`
})
</script>

<template>
  <div class="slidev-layout cm-ide-layout">
    <header v-if="!hideWindowBar" class="cm-window-bar">
      <div class="cm-window-tabs">
        <div class="cm-window-tab cm-window-tab--active">
          <span class="cm-tab-prefix">&gt;_</span>
          <span>{{ tabLabel }}</span>
        </div>
      </div>

      <div v-if="badge || $slots.actions" class="cm-window-actions">
        <slot name="actions">
          <NeonBadge v-if="badge" :variant="badgeVariant || 'outline-cyan'" size="sm">
            {{ badge }}
          </NeonBadge>
        </slot>
      </div>
    </header>

    <main class="cm-ide-content">
      <div v-if="$slots.header" class="cm-ide-header">
        <slot name="header" />
      </div>

      <div class="cm-ide-body">
        <slot />
      </div>
    </main>
  </div>
</template>

<style scoped>
.cm-ide-layout {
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

.cm-ide-layout.cm-light .cm-window-bar {
  background: #F8FAFC;
  border-bottom-color: #E2E8F0;
}

.cm-ide-layout.cm-dark .cm-window-bar {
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

.cm-window-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.cm-ide-content {
  flex: 1;
  min-height: 0;
  padding: 1.2rem 2.75rem var(--cm-content-pb, 1.2rem) 2.75rem;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  overflow-x: hidden;
}

.cm-ide-header {
  flex-shrink: 0;
  text-align: left;
  margin-bottom: 0.75rem;
}

.cm-ide-body {
  width: 100%;
  margin-top: auto;
  margin-bottom: auto;
  display: flex;
  flex-direction: column;
  justify-content: center;
  text-align: left;
}

.cm-ide-body :deep(> :last-child),
.cm-ide-body :deep(> :has(+ .cm-footnote--pinned)) {
  margin-bottom: 0;
}
</style>
