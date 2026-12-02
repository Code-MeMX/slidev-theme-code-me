<script setup lang="ts">
withDefaults(defineProps<{
  image: string
  alt?: string
  caption?: string
  tab?: string
  overlay?: boolean
  hideWindowBar?: boolean
}>(), {
  alt: 'Visual CODE ME',
  tab: 'visual_hud.tsx',
  overlay: false,
  hideWindowBar: false,
})
</script>

<template>
  <div class="slidev-layout cm-img-right">
    <header v-if="!hideWindowBar" class="cm-window-bar">
      <div class="cm-window-tabs">
        <div class="cm-window-tab">
          <span class="cm-tab-prefix">&gt;_</span>
          <span>{{ tab }}</span>
        </div>
      </div>
    </header>

    <div class="cm-ir-grid">
      <div class="cm-ir-copy">
        <slot />
      </div>

      <figure class="cm-ir-media">
        <div class="cm-hud-frame">
          <span class="cm-corner cm-corner--tl" />
          <span class="cm-corner cm-corner--tr" />
          <span class="cm-corner cm-corner--bl" />
          <span class="cm-corner cm-corner--br" />
          <img :src="image" :alt="alt" class="cm-ir-img">
          <div v-if="overlay" class="cm-ir-overlay" />
        </div>
        <figcaption v-if="caption" class="cm-ir-caption">
          // {{ caption }}
        </figcaption>
      </figure>
    </div>
  </div>
</template>

<style scoped>
.cm-img-right {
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

.cm-img-right.cm-light .cm-window-bar {
  background: #F8FAFC;
  border-bottom-color: #E2E8F0;
}

.cm-img-right.cm-dark .cm-window-bar {
  background: #0A0F1E;
  border-bottom-color: #1E293B;
}

.cm-window-tabs {
  display: flex;
  align-items: center;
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

.cm-ir-grid {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  gap: 2.25rem;
  align-items: center;
  padding: 1.15rem 2.75rem var(--cm-content-pb, 1.15rem) 2.75rem;
  overflow-y: auto;
  overflow-x: hidden;
}

.cm-ir-copy {
  text-align: left;
}

.cm-ir-copy :deep(> :last-child),
.cm-ir-copy :deep(> :has(+ .cm-footnote--pinned)) {
  margin-bottom: 0;
}

.cm-ir-media {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.cm-hud-frame {
  position: relative;
  padding: 8px;
  background: var(--cm-surface);
  border: 1px solid var(--cm-border-color);
  border-radius: 0.6rem;
  overflow: hidden;
}

.cm-ir-img {
  display: block;
  width: 100%;
  max-height: 340px;
  object-fit: cover;
  border-radius: 0.35rem;
}

.cm-ir-overlay {
  position: absolute;
  inset: 8px;
  background: rgba(10, 15, 30, 0.7);
  border-radius: 0.35rem;
  pointer-events: none;
}

.cm-corner {
  position: absolute;
  width: 14px;
  height: 14px;
  z-index: 2;
  pointer-events: none;
}

.cm-corner--tl {
  top: 0;
  left: 0;
  border-top: 2px solid var(--cm-accent);
  border-left: 2px solid var(--cm-accent);
}

.cm-corner--tr {
  top: 0;
  right: 0;
  border-top: 2px solid var(--cm-accent);
  border-right: 2px solid var(--cm-accent);
}

.cm-corner--bl {
  bottom: 0;
  left: 0;
  border-bottom: 2px solid var(--cm-accent);
  border-left: 2px solid var(--cm-accent);
}

.cm-corner--br {
  bottom: 0;
  right: 0;
  border-bottom: 2px solid var(--cm-accent);
  border-right: 2px solid var(--cm-accent);
}

.cm-ir-caption {
  font-family: var(--cm-font-mono);
  font-size: 0.75rem;
  color: var(--cm-ink-secondary);
  text-align: right;
}
</style>
