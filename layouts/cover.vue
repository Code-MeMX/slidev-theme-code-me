<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  background?: string
  tag?: string
  author?: string
  date?: string
  event?: string
  showWeave?: boolean
}>(), {
  tag: '>_ DECK // v2.0',
  showWeave: true,
})

const { $slidev } = useSlideContext()
const resolvedAuthor = computed(() => props.author || $slidev.configs.author || '')
</script>

<template>
  <div class="slidev-layout cm-cover">
    <div
      v-if="background"
      class="cm-cover-bg"
      :style="{ backgroundImage: `url(${background})` }"
    />
    <div v-if="background" class="cm-cover-overlay" />

    <header class="cm-cover-header">
      <CodeMeLogo variant="master" :width="148" compact />
      <div class="cm-cover-hud">
        <span class="cm-accent-pill">{{ tag }}</span>
      </div>
    </header>

    <main class="cm-cover-main" :class="{ 'cm-cover-main--split': !!$slots.media }">
      <div class="cm-cover-copy">
        <div class="cm-cover-accent-line" />
        <div class="cm-cover-slot">
          <slot />
        </div>
      </div>
      <div v-if="$slots.media" class="cm-cover-media">
        <slot name="media" />
      </div>
    </main>

    <footer class="cm-cover-meta">
      <div class="cm-cover-meta-row">
        <span v-if="resolvedAuthor" class="cm-meta-item">
          <span class="cm-meta-key">USER:</span> {{ resolvedAuthor }}
        </span>
        <span v-if="event" class="cm-meta-item">
          <span class="cm-meta-key">HOST:</span> {{ event }}
        </span>
        <span v-if="date" class="cm-meta-item">
          <span class="cm-meta-key">BUILD:</span> {{ date }}
        </span>
      </div>
      <PixelWeave v-if="showWeave" :height="8" :opacity="0.85" />
    </footer>
  </div>
</template>

<style scoped>
.cm-cover {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 1.5rem 2.75rem 1.5rem 2.75rem;
}

.cm-cover-bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  z-index: 0;
}

.cm-cover-overlay {
  position: absolute;
  inset: 0;
  background: rgba(10, 15, 30, 0.8);
  z-index: 0;
}

.cm-cover-header,
.cm-cover-main,
.cm-cover-meta {
  position: relative;
  z-index: 2;
}

.cm-cover-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-shrink: 0;
}

.cm-cover-hud {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.cm-cover-main {
  margin-top: auto;
  margin-bottom: auto;
  width: 100%;
  max-width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.65rem;
  text-align: left;
}

.cm-cover-main--split {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  align-items: center;
  gap: 2rem;
}

.cm-cover-copy {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.65rem;
  min-width: 0;
}

.cm-cover-media {
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 0;
}

.cm-cover-accent-line {
  width: 64px;
  height: 3px;
  background: var(--cm-accent);
  border-radius: 2px;
}

.cm-cover-slot :deep(h1) {
  font-size: 3.1rem;
  font-weight: 900;
  line-height: 1.06;
  margin-bottom: 0.7rem;
  color: var(--cm-ink);
}

.cm-cover-slot :deep(h2) {
  font-size: 1.35rem;
  color: var(--cm-accent);
  margin-bottom: 0.65rem;
}

.cm-cover-slot :deep(p) {
  font-size: 1.12rem;
  color: var(--cm-ink-secondary);
  max-width: 680px;
  margin-bottom: 0.5rem;
}

.cm-cover-meta {
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
  flex-shrink: 0;
}

.cm-cover-meta-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.5rem;
  font-family: var(--cm-font-mono);
  font-size: 0.78rem;
  color: var(--cm-ink-secondary);
  letter-spacing: 0.05em;
}

.cm-meta-key {
  color: var(--cm-accent);
  font-weight: 700;
}
</style>
