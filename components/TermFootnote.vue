<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

export interface TermFootnoteItem {
  term: string
  def: string
}

const props = withDefaults(defineProps<{
  items: TermFootnoteItem[]
  theme?: 'light' | 'dark'
  pinned?: boolean
}>(), {
  theme: 'light',
  pinned: true,
})

const footnoteEl = ref<HTMLElement | null>(null)
let currentLayoutEl: HTMLElement | null = null
let resizeObserver: ResizeObserver | null = null

// 36px pinned bottom offset - 28px global status bar height
const FOOTNOTE_BOTTOM_GAP = 8

function clearLayoutOffset() {
  if (!currentLayoutEl) return
  currentLayoutEl.style.removeProperty('--cm-footnote-offset')
  currentLayoutEl = null
}

function syncLayoutOffset() {
  const el = footnoteEl.value
  if (!el || !props.pinned || !props.items?.length) {
    clearLayoutOffset()
    return
  }

  const layoutEl = el.closest('.slidev-layout') as HTMLElement | null
  if (!layoutEl) return

  if (currentLayoutEl && currentLayoutEl !== layoutEl) {
    currentLayoutEl.style.removeProperty('--cm-footnote-offset')
  }
  currentLayoutEl = layoutEl

  const height = el.offsetHeight
  if (height > 0) {
    layoutEl.style.setProperty('--cm-footnote-offset', `${Math.ceil(height) + FOOTNOTE_BOTTOM_GAP}px`)
  }
}

function setupObserver() {
  resizeObserver?.disconnect()
  resizeObserver = null

  if (typeof ResizeObserver === 'undefined' || !footnoteEl.value || !props.pinned) return

  resizeObserver = new ResizeObserver(() => {
    syncLayoutOffset()
  })
  resizeObserver.observe(footnoteEl.value)
}

onMounted(() => {
  syncLayoutOffset()
  setupObserver()
  if (typeof document !== 'undefined' && 'fonts' in document) {
    document.fonts.ready.then(() => {
      syncLayoutOffset()
    })
  }
})

watch(
  () => [props.items, props.pinned] as const,
  async () => {
    await nextTick()
    syncLayoutOffset()
    setupObserver()
  },
  { deep: true },
)

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  resizeObserver = null
  clearLayoutOffset()
})
</script>

<template>
  <aside
    v-if="items && items.length"
    ref="footnoteEl"
    class="cm-footnote"
    :class="[
      `cm-footnote--${theme}`,
      { 'cm-footnote--pinned': pinned },
    ]"
    aria-label="Glosario de términos"
  >
    <span class="cm-footnote-label">// GLOSARIO</span>
    <span class="cm-footnote-list">
      <span
        v-for="(item, index) in items"
        :key="`${item.term}-${index}`"
        class="cm-footnote-entry"
      >
        <strong class="cm-footnote-term">{{ item.term }}:</strong>
        <span class="cm-footnote-def">{{ item.def }}</span>
        <span v-if="index < items.length - 1" class="cm-footnote-sep" aria-hidden="true">·</span>
      </span>
    </span>
  </aside>
</template>

<style scoped>
.cm-footnote {
  display: flex;
  align-items: baseline;
  flex-wrap: nowrap;
  gap: 0.65rem;
  padding: 0.34rem 0.68rem;
  border-radius: 6px;
  font-family: var(--cm-font-mono);
  font-size: 10.5px;
  line-height: 1.35;
  text-align: left;
  box-sizing: border-box;
}

.cm-footnote--pinned {
  position: absolute;
  left: 2.75rem;
  right: 2.75rem;
  bottom: 36px;
  z-index: 12;
}

.cm-footnote--light {
  background: rgba(248, 250, 252, 0.96);
  border: 1px solid #E2E8F0;
  color: #334155;
}

.cm-footnote--dark {
  background: rgba(19, 28, 49, 0.94);
  border: 1px solid #1E293B;
  color: #94A3B8;
}

.cm-footnote-label {
  flex-shrink: 0;
  font-weight: 800;
  letter-spacing: 0.06em;
  color: var(--cm-accent);
  white-space: nowrap;
}

.cm-footnote-list {
  flex: 1 1 0%;
  min-width: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.16rem 0.45rem;
}

.cm-footnote-entry {
  display: inline;
}

.cm-footnote-term {
  margin-right: 0.28rem;
}

.cm-footnote--light .cm-footnote-term {
  color: #0F172A;
  font-weight: 700;
}

.cm-footnote--dark .cm-footnote-term {
  color: #F8FAFC;
  font-weight: 700;
}

.cm-footnote--light .cm-footnote-def {
  color: #475569;
}

.cm-footnote--dark .cm-footnote-def {
  color: #94A3B8;
}

.cm-footnote--light .cm-footnote-sep {
  color: #CBD5E1;
  margin-left: 0.45rem;
}

.cm-footnote--dark .cm-footnote-sep {
  color: #334155;
  margin-left: 0.45rem;
}
</style>
