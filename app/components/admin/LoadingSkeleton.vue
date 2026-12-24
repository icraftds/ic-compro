<script setup lang="ts">
defineProps<{
  variant: 'overview' | 'analytics' | 'analytics-summary' | 'form' | 'cards' | 'messages'
  label?: string
}>()
</script>

<template>
  <div class="cms-skeleton" :data-variant="variant">
    <span v-if="label" class="sr-only" role="status">{{ label }}</span>

    <div v-if="variant === 'overview' || variant === 'analytics'" class="skeleton-stats" aria-hidden="true">
      <div v-for="item in 4" :key="item" class="skeleton-panel skeleton-stat">
        <span class="skeleton-block skeleton-icon"></span>
        <span class="skeleton-block skeleton-metric"></span>
        <span class="skeleton-block skeleton-line"></span>
      </div>
    </div>

    <div class="skeleton-panel" :class="{ 'skeleton-form-panel': variant === 'form' }" aria-hidden="true">
      <div class="skeleton-heading">
        <div>
          <span class="skeleton-block skeleton-title"></span>
          <span class="skeleton-block skeleton-line"></span>
        </div>
        <span v-if="variant === 'cards' || variant === 'messages'" class="skeleton-block skeleton-button"></span>
      </div>

      <div v-if="variant === 'cards'" class="skeleton-cards">
        <div v-for="item in 3" :key="item" class="skeleton-tile">
          <span class="skeleton-block skeleton-preview"></span>
          <div class="skeleton-tile-body">
            <span class="skeleton-block skeleton-title"></span>
            <span class="skeleton-block skeleton-line"></span>
            <span class="skeleton-block skeleton-line skeleton-short"></span>
          </div>
        </div>
      </div>

      <div v-else-if="variant === 'form'" class="skeleton-fields">
        <div v-for="field in 4" :key="field">
          <span class="skeleton-block skeleton-label"></span>
          <span class="skeleton-block skeleton-input"></span>
        </div>
        <span class="skeleton-block skeleton-input skeleton-textarea"></span>
      </div>

      <div v-else-if="variant === 'messages'" class="skeleton-list">
        <div v-for="item in 3" :key="item" class="skeleton-message">
          <span class="skeleton-block skeleton-avatar"></span>
          <div>
            <span class="skeleton-block skeleton-title"></span>
            <span class="skeleton-block skeleton-line"></span>
          </div>
        </div>
      </div>

      <div v-else class="skeleton-chart">
        <span v-for="height in [32, 58, 42, 74, 61, 84, 68]" :key="height" class="skeleton-block"
          :style="{ height: `${height}%` }"></span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cms-skeleton { --skeleton-ink: #e7eef8; display: grid; gap: 1rem; }
.skeleton-panel { min-width: 0; padding: clamp(1rem, 2.5vw, 1.5rem); border: 1px solid #dce5f0; border-radius: .85rem; background: #fff; }
.skeleton-block {
  display: block;
  max-width: 100%;
  border-radius: .36rem;
  background: linear-gradient(100deg, var(--skeleton-ink) 25%, #f5f8fc 47%, var(--skeleton-ink) 69%) var(--skeleton-position, 100%) 0 / 240% 100%;
  animation: skeleton-shimmer 1.65s ease-in-out infinite;
}
.skeleton-stats, .skeleton-cards, .skeleton-fields { display: grid; gap: .85rem; grid-template-columns: minmax(0, 1fr); }
.skeleton-heading { display: flex; justify-content: space-between; align-items: center; gap: .65rem; margin-bottom: 1.1rem; }
.skeleton-heading > div { flex: 1; min-width: 0; }
.skeleton-title { height: .9rem; width: min(100%, 11rem); }
.skeleton-line { height: .64rem; width: min(92%, 15rem); margin-top: .58rem; }
.skeleton-short { width: 58%; }
.skeleton-button { width: 5.5rem; height: 2.15rem; flex: none; }
.skeleton-icon { width: 2.5rem; height: 2.5rem; border-radius: .6rem; margin-bottom: .75rem; }
.skeleton-metric { width: 3.3rem; height: 1.45rem; }
.skeleton-stat .skeleton-line { width: 66%; }
.skeleton-tile { overflow: hidden; border: 1px solid #e9eff6; border-radius: .75rem; }
.skeleton-preview { height: 7.5rem; border-radius: 0; }
.skeleton-tile-body { padding: .9rem; }
.skeleton-form-panel { max-width: 55rem; }
.skeleton-label { width: 38%; height: .66rem; margin-bottom: .45rem; }
.skeleton-input { height: 2.7rem; border-radius: .6rem; }
.skeleton-textarea { grid-column: 1 / -1; height: 4.5rem; }
.skeleton-list { display: grid; gap: .65rem; }
.skeleton-message { display: flex; gap: .8rem; padding: .8rem; border: 1px solid #e9eff6; border-radius: .7rem; }
.skeleton-message > div { flex: 1; min-width: 0; }
.skeleton-avatar { width: 2.25rem; height: 2.25rem; border-radius: 50%; flex: none; }
.skeleton-chart { height: 9.5rem; display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); align-items: end; gap: clamp(.35rem, 2vw, 1rem); }
[data-variant="analytics-summary"] .skeleton-chart { height: 6rem; }

@keyframes skeleton-shimmer {
  to { background-position: -130% 0; }
}

@media (min-width: 40rem) {
  .skeleton-stats, .skeleton-cards, .skeleton-fields { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

@media (min-width: 80rem) {
  .skeleton-stats { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .skeleton-cards { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}

@media (prefers-reduced-motion: reduce) {
  .skeleton-block { animation: none; background: var(--skeleton-ink); }
}
</style>
