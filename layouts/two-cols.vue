<script setup lang="ts">
import { computed } from 'vue'
import { useNav } from '@slidev/client'

const props = withDefaults(defineProps<{
  tab?: string
  badge?: string
  badgeVariant?: 'pink' | 'cyan' | 'green' | 'outline-cyan' | 'outline-pink'
  ratio?: '50-50' | '40-60' | '60-40'
  divider?: boolean
  hideWindowBar?: boolean
}>(), {
  ratio: '50-50',
  divider: true,
  hideWindowBar: false,
})

const { currentPage } = useNav()

const tabLabel = computed(() => props.tab || `split_${String(currentPage.value).padStart(2, '0')}.tsx`)

const gridCols = computed(() => {
  if (props.ratio === '40-60') return '2fr 3fr'
  if (props.ratio === '60-40') return '3fr 2fr'
  return '1fr 1fr'
})
</script>

<template>
  <div class="slidev-layout cm-two-cols">
    <header v-if="!hideWindowBar" class="cm-window-bar">
      <div class="cm-window-tabs">
        <div class="cm-window-tab">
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

    <div class="cm-two-cols-wrap">
      <div v-if="$slots.header" class="cm-two-cols-header">
        <slot name="header" />
      </div>

      <div class="cm-two-cols-grid" :style="{ gridTemplateColumns: gridCols }">
        <div class="cm-col-left">
          <slot />
        </div>
        <div class="cm-col-right" :class="{ 'cm-col-right--divided': divider }">
          <slot name="right" />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cm-two-cols {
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

.cm-two-cols.cm-light .cm-window-bar {
  background: #F8FAFC;
  border-bottom-color: #E2E8F0;
}

.cm-two-cols.cm-dark .cm-window-bar {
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

.cm-two-cols-wrap {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding: 1.15rem 2.75rem var(--cm-content-pb, 1.15rem) 2.75rem;
  overflow-y: auto;
  overflow-x: hidden;
}

.cm-two-cols-header {
  flex-shrink: 0;
  margin-bottom: 0.85rem;
  text-align: left;
}

.cm-two-cols-grid {
  flex: 1 0 auto;
  display: grid;
  gap: 2rem;
  align-items: stretch;
}

.cm-col-left,
.cm-col-right {
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-width: 0;
  text-align: left;
}

.cm-col-left :deep(> :last-child),
.cm-col-right :deep(> :last-child),
.cm-col-left :deep(> :has(+ .cm-footnote--pinned)),
.cm-col-right :deep(> :has(+ .cm-footnote--pinned)) {
  margin-bottom: 0;
}

.cm-col-right--divided {
  padding-left: 2rem;
  border-left: 1px solid var(--cm-border-color);
}
</style>
