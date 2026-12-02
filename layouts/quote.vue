<script setup lang="ts">
defineProps<{
  author?: string
  role?: string
  tag?: string
}>()
</script>

<template>
  <div class="slidev-layout cm-quote-layout">
    <div class="cm-quote-card">
      <div class="cm-quote-top">
        <span class="cm-quote-glyph">/*</span>
        <span v-if="tag" class="cm-accent-pill">{{ tag }}</span>
      </div>

      <div class="cm-quote-body">
        <slot />
      </div>

      <div v-if="author || role" class="cm-quote-footer">
        <span class="cm-quote-prompt">&gt;_</span>
        <span v-if="author" class="cm-quote-author">{{ author }}</span>
        <span v-if="role" class="cm-quote-role">// {{ role }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cm-quote-layout {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2.5rem 4rem calc(3.5rem + var(--cm-footnote-offset, 0px)) 4rem;
}

.cm-quote-card {
  width: 100%;
  max-width: 780px;
  background: var(--cm-surface);
  border: 1px solid var(--cm-border-color);
  border-left: 4px solid var(--cm-accent);
  border-radius: 0 1rem 1rem 0;
  padding: 2.15rem 2.4rem;
  text-align: left;
}

.cm-quote-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
}

.cm-quote-glyph {
  font-family: var(--cm-font-mono);
  font-size: 2.1rem;
  font-weight: 800;
  line-height: 1;
  color: var(--cm-accent);
}

.cm-quote-body :deep(p),
.cm-quote-body :deep(h1),
.cm-quote-body :deep(h2) {
  font-family: var(--cm-font-secundaria);
  font-size: 1.6rem;
  font-weight: 600;
  font-style: normal;
  text-transform: none;
  letter-spacing: 0;
  line-height: 1.48;
  color: var(--cm-ink);
  margin: 0 0 1.35rem 0;
}

.cm-quote-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.6rem;
  font-family: var(--cm-font-mono);
  font-size: 0.85rem;
}

.cm-quote-prompt {
  color: var(--cm-accent);
  font-weight: 800;
}

.cm-quote-author {
  color: var(--cm-ink);
  font-weight: 700;
}

.cm-quote-role {
  color: var(--cm-ink-secondary);
}
</style>
