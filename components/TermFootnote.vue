<script setup lang="ts">
export interface TermFootnoteItem {
  term: string
  def: string
}

withDefaults(defineProps<{
  items: TermFootnoteItem[]
  theme?: 'light' | 'dark'
  pinned?: boolean
}>(), {
  theme: 'light',
  pinned: true,
})
</script>

<template>
  <aside
    v-if="items && items.length"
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
        <span v-if="index > 0" class="cm-footnote-sep" aria-hidden="true">·</span>
        <strong class="cm-footnote-term">{{ item.term }}:</strong>
        <span class="cm-footnote-def">{{ item.def }}</span>
      </span>
    </span>
  </aside>
</template>

<style scoped>
.cm-footnote {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0.3rem 0.65rem;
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
}

.cm-footnote-list {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.25rem 0.55rem;
  min-width: 0;
}

.cm-footnote-entry {
  display: inline-flex;
  align-items: baseline;
  gap: 0.28rem;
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
  margin-right: 0.15rem;
}

.cm-footnote--dark .cm-footnote-sep {
  color: #334155;
  margin-right: 0.15rem;
}
</style>
