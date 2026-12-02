<script setup lang="ts">
import { computed } from 'vue'
import { useNav } from '@slidev/client'
import { useWheelNavigation } from './setup/wheel'

const { currentPage, total, currentSlideRoute, isPrintMode } = useNav()
useWheelNavigation()

const fm = computed(() => (currentSlideRoute.value?.meta?.slide as any)?.frontmatter ?? {})
const layout = computed(() => fm.value.layout || 'default')

const showGrid = computed(() => !fm.value.hideGrid)
const showStatusBar = computed(() => {
  if (fm.value.hideStatusBar === true) return false
  if (fm.value.hideStatusBar === false) return true
  return !['cover', 'end'].includes(layout.value)
})

const progressPercent = computed(() => {
  if (!total.value || total.value <= 0) return 0
  return Math.min(100, Math.max(0, (currentPage.value / total.value) * 100))
})

const paddedCurrent = computed(() => String(currentPage.value).padStart(2, '0'))
const paddedTotal = computed(() => String(total.value).padStart(2, '0'))
const modeTag = computed(() => fm.value.mode || 'MODE: AXOLOTL')
</script>

<template>
  <!-- Layer 0: Subtle Ambient Grid -->
  <div class="cm-ambient-layer" aria-hidden="true">
    <div v-if="showGrid" class="cm-bg-grid" />
  </div>

  <!-- Layer 30: Persistent Decorative Status Bar & 2px Progress Track -->
  <footer class="cm-global-footer">
    <div v-if="showStatusBar" class="cm-status-bar">
      <div class="cm-status-left">
        <span class="cm-status-brand">&gt;_ CODE_ME</span>
        <span class="cm-status-sep">|</span>
        <span class="cm-status-mode">{{ modeTag }}</span>
      </div>
      <div class="cm-status-right">
        <span class="cm-status-meta">UTF-8</span>
        <span class="cm-status-meta">LN {{ paddedCurrent }}</span>
        <span class="cm-status-counter">
          <span class="cm-counter-current">{{ paddedCurrent }}</span>
          <span class="cm-counter-slash">/</span>
          <span>{{ paddedTotal }}</span>
        </span>
      </div>
    </div>

    <div v-if="!isPrintMode" class="cm-progress-track" role="progressbar" :aria-valuenow="currentPage" :aria-valuemax="total">
      <div class="cm-progress-fill" :style="{ width: `${progressPercent}%` }" />
    </div>
  </footer>
</template>

<style scoped>
.cm-ambient-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  overflow: hidden;
}

.cm-bg-grid {
  position: absolute;
  inset: 0;
  opacity: 0.35;
  background-image:
    linear-gradient(to right, rgba(0, 229, 255, 0.06) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(0, 229, 255, 0.06) 1px, transparent 1px);
  background-size: 40px 40px;
}

.cm-global-footer {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 30;
  pointer-events: none;
}

.cm-status-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 26px;
  padding: 0 2.75rem;
  background: #0A0F1E;
  border-top: 1px solid #1E293B;
  font-family: var(--cm-font-mono);
  font-size: 10.5px;
  letter-spacing: 0.05em;
  color: #94A3B8;
}

.cm-status-left,
.cm-status-right {
  display: flex;
  align-items: center;
  gap: 10px;
}

.cm-status-brand {
  color: #00E5FF;
  font-weight: 700;
}

.cm-status-sep {
  color: #64748B;
}

.cm-status-mode {
  color: #94A3B8;
}

.cm-status-meta {
  color: #64748B;
}

.cm-status-counter {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 1px 6px;
  border-radius: 3px;
  background: rgba(0, 229, 255, 0.08);
  border: 1px solid rgba(0, 229, 255, 0.25);
  color: #94A3B8;
  font-weight: 700;
}

.cm-counter-current {
  color: #00E5FF;
}

.cm-counter-slash {
  color: #64748B;
}

.cm-progress-track {
  width: 100%;
  height: 2px;
  background: rgba(148, 163, 184, 0.18);
}

.cm-progress-fill {
  height: 100%;
  background: #00E5FF;
  transition: width 260ms cubic-bezier(0.22, 1, 0.36, 1);
}
</style>
