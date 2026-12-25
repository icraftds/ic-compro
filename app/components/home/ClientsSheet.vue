<template>
  <div>
    <div
      id="ourClientSheetOverlay"
      :class="{ active: open }"
      @click="emit('close')"
    ></div>

    <div
      id="ourClientSheet"
      ref="sheetRef"
      :class="{ active: open }"
      :inert="!open"
      role="dialog"
      aria-modal="true"
      aria-labelledby="client-sheet-heading"
    >
      <div class="sheet-top-bar">
        <button
          type="button"
          class="sheet-drag-handle"
          aria-label="Tutup daftar klien"
          @click="emit('close')"
        ></button>

        <button
          ref="closeBtnRef"
          type="button"
          class="sheet-close-btn"
          aria-label="Tutup daftar klien"
          @click="emit('close')"
        >
          <i class="fa-solid fa-xmark text-sm" aria-hidden="true"></i>
        </button>
      </div>

      <div class="sheet-header-box">
        <div class="sheet-eyebrow">
          <span class="sheet-eyebrow-dot"></span>
          <span>Mitra &amp; Kepercayaan</span>
        </div>

        <h2 id="client-sheet-heading">
          {{ settings.clientsSheetTitle || 'Dipercaya oleh Mitra & Klien Kami' }}
        </h2>
        <p v-if="settings.clientsSheetSubtitle">
          {{ settings.clientsSheetSubtitle }}
        </p>

        <div v-if="clients.length || testimonials.length" class="sheet-metrics-row">
          <span v-if="clients.length" class="sheet-metric-pill">
            <i class="fa-solid fa-building-shield text-[#1472FF]" aria-hidden="true"></i>
            <strong>{{ clients.length }}+</strong> Mitra &amp; Klien
          </span>
          <span v-if="testimonials.length" class="sheet-metric-pill">
            <i class="fa-solid fa-comment-dots text-[#0284c7]" aria-hidden="true"></i>
            <strong>{{ testimonials.length }}</strong> Testimoni
          </span>
        </div>
      </div>

      <!-- Client Logos Marquee (auto-switches to static wrap under prefers-reduced-motion) -->
      <div v-if="normalizedClients.length" class="sheet-marquee" aria-label="Logo klien iCraft">
        <div class="sheet-marquee-inner">
          <template v-for="setIdx in 2" :key="setIdx">
            <div class="sheet-marquee-group" :class="{ 'is-clone': setIdx !== 1 }">
              <template v-for="passIdx in 2" :key="`${setIdx}-${passIdx}`">
                <div
                  class="sheet-marquee-pass"
                  :class="{ 'is-clone': setIdx !== 1 || passIdx !== 1 }"
                >
                  <template v-for="client in normalizedClients" :key="`${setIdx}-${passIdx}-${client.id || client.name}`">
                    <a
                      v-if="client.safeUrl"
                      :href="client.safeUrl"
                      target="_blank"
                      rel="noopener noreferrer"
                      :tabindex="setIdx === 1 && passIdx === 1 ? undefined : -1"
                      :aria-hidden="setIdx !== 1 || passIdx !== 1 ? 'true' : undefined"
                      :data-track-label="`Klien: ${client.displayName}`"
                      data-track-category="client"
                      class="sheet-logo-tile is-clickable"
                    >
                      <span class="sheet-tile-ext" aria-hidden="true">
                        <i class="fa-solid fa-arrow-up-right-from-square text-[9px]"></i>
                      </span>
                      <div class="sheet-logo-stage">
                        <img
                          :src="client.src"
                          :alt="client.name"
                          class="sheet-logo-img"
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                      <span class="sheet-logo-name">{{ client.displayName }}</span>
                      <span v-if="client.host" class="sheet-logo-host font-mono">{{ client.host }}</span>
                    </a>

                    <div
                      v-else
                      :aria-hidden="setIdx !== 1 || passIdx !== 1 ? 'true' : undefined"
                      class="sheet-logo-tile is-static"
                    >
                      <div class="sheet-logo-stage">
                        <img
                          :src="client.src"
                          :alt="client.name"
                          class="sheet-logo-img"
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                      <span class="sheet-logo-name">{{ client.displayName }}</span>
                      <span class="sheet-logo-status">Mitra Proyek</span>
                    </div>
                  </template>
                </div>
              </template>
            </div>
          </template>
        </div>
      </div>

      <!-- Elevated Frosted Glass Testimonials Bento -->
      <div v-if="testimonials.length" class="sheet-bento">
        <figure
          v-for="item in testimonials"
          :key="item.id || item.author"
          class="sheet-card"
          :class="{ large: item.large }"
        >
          <div class="sheet-card-top">
            <span class="sheet-quote-orb" aria-hidden="true">
              <i class="fa-solid fa-quote-left text-xs"></i>
            </span>
            <span v-if="item.large" class="sheet-spotlight-pill">
              <i class="fa-solid fa-star text-[10px]" aria-hidden="true"></i>
              <span>Mitra Utama</span>
            </span>
          </div>

          <blockquote class="sheet-review">“{{ item.review }}”</blockquote>

          <figcaption class="sheet-author">
            <div class="sheet-avatar" aria-hidden="true">
              {{ resolveInitial(item.author, item.initial) }}
            </div>
            <div class="sheet-author-info">
              <h4>{{ item.author }}</h4>
              <p>{{ item.role }}</p>
            </div>
          </figcaption>
        </figure>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onUnmounted, ref, watch } from 'vue'

const props = defineProps<{
  open: boolean
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

const sheetRef = ref<HTMLElement | null>(null)
const closeBtnRef = ref<HTMLButtonElement | null>(null)
const { settings, clients, testimonials } = useCms()

let previousFocusedEl: HTMLElement | null = null
let previousBodyOverflow: string | null = null

function resolveClientUrl(raw?: string | null): string | undefined {
  const trimmed = String(raw || '').trim()
  if (!trimmed) return undefined
  if (/^(javascript|data|vbscript):/i.test(trimmed)) return undefined
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`
  try {
    const parsed = new URL(candidate)
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return undefined
    if (!parsed.hostname || !parsed.hostname.includes('.')) return undefined
    return parsed.href
  } catch {
    return undefined
  }
}

function formatClientHost(safeUrl?: string): string {
  if (!safeUrl) return ''
  try {
    return new URL(safeUrl).hostname.replace(/^www\./, '')
  } catch {
    return ''
  }
}

function resolveInitial(author?: string, initial?: string): string {
  const cleanInitial = String(initial || '').trim()
  if (cleanInitial) return cleanInitial
  const cleanAuthor = String(author || '').trim()
  return cleanAuthor ? cleanAuthor.charAt(0).toUpperCase() : '?'
}

const normalizedClients = computed(() =>
  clients.value.map(client => {
    const safeUrl = resolveClientUrl(client.url)
    return {
      ...client,
      displayName: String(client.shortName || client.name || '').trim(),
      safeUrl,
      host: formatClientHost(safeUrl)
    }
  })
)

function lockScroll() {
  if (!import.meta.client || previousBodyOverflow !== null) return
  previousBodyOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
}

function unlockScroll() {
  if (!import.meta.client || previousBodyOverflow === null) return
  document.body.style.overflow = previousBodyOverflow
  previousBodyOverflow = null
}

watch(
  () => props.open,
  async (isOpen, wasOpen) => {
    if (!import.meta.client) return
    if (isOpen && !wasOpen) {
      previousFocusedEl = document.activeElement instanceof HTMLElement ? document.activeElement : null
      lockScroll()
      await nextTick()
      closeBtnRef.value?.focus({ preventScroll: true })
    } else if (!isOpen && wasOpen) {
      unlockScroll()
      previousFocusedEl?.focus({ preventScroll: true })
      previousFocusedEl = null
    }
  },
  { immediate: true }
)

onUnmounted(() => {
  unlockScroll()
})

defineExpose({
  sheetRef
})
</script>

<style scoped>
#ourClientSheetOverlay {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.36);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  z-index: 1000;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.35s ease;
}

#ourClientSheetOverlay.active {
  opacity: 1;
  pointer-events: auto;
}

#ourClientSheet {
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%) translateY(100%);
  width: 100%;
  max-width: 1120px;
  max-height: min(86dvh, calc(100vh - 96px));
  overflow-y: auto;
  background: linear-gradient(180deg, rgba(242, 248, 255, 0.96) 0%, rgba(255, 255, 255, 0.98) 100%);
  backdrop-filter: blur(22px);
  -webkit-backdrop-filter: blur(22px);
  border-top: 1px solid rgba(255, 255, 255, 0.98);
  border-left: 1px solid rgba(255, 255, 255, 0.92);
  border-right: 1px solid rgba(255, 255, 255, 0.92);
  border-radius: 36px 36px 0 0;
  padding: 20px 36px 52px;
  box-sizing: border-box;
  box-shadow: 0 -24px 60px rgba(15, 45, 90, 0.14);
  z-index: 1001;
  transition: transform 0.52s cubic-bezier(0.16, 1, 0.3, 1);
  font-family: 'Fredoka', sans-serif;
}

#ourClientSheet.active {
  transform: translateX(-50%) translateY(0);
}

#ourClientSheet::-webkit-scrollbar {
  width: 6px;
}

#ourClientSheet::-webkit-scrollbar-thumb {
  background: rgba(20, 114, 255, 0.22);
  border-radius: 4px;
}

.sheet-top-bar {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  margin-bottom: 12px;
}

.sheet-drag-handle {
  width: 54px;
  height: 5px;
  border: none;
  padding: 0;
  background: rgba(148, 163, 184, 0.45);
  border-radius: 10px;
  cursor: pointer;
  transition: background 0.25s ease;
}

.sheet-drag-handle:hover {
  background: #1472FF;
}

.sheet-close-btn {
  position: absolute;
  right: 0;
  top: 0;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.95);
  background: rgba(255, 255, 255, 0.82);
  color: #334155;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 8px 20px rgba(15, 45, 90, 0.08);
  transition: background-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

.sheet-close-btn:hover {
  background: #1472FF;
  color: #ffffff;
  transform: scale(1.05);
}

.sheet-header-box {
  text-align: center;
  margin-bottom: 30px;
}

.sheet-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px 14px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.78);
  border: 1px solid rgba(255, 255, 255, 0.96);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #1472FF;
  margin-bottom: 12px;
}

.sheet-eyebrow-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #00d2ff;
}

.sheet-header-box h2 {
  font-family: 'Fredoka', sans-serif;
  font-size: clamp(1.65rem, 3.2vw, 2.35rem);
  color: #0f172a;
  margin: 0 0 8px;
  line-height: 1.15;
}

.sheet-header-box p {
  font-size: 0.96rem;
  color: #475569;
  max-width: 580px;
  margin: 0 auto;
  line-height: 1.6;
}

.sheet-metrics-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-top: 16px;
}

.sheet-metric-pill {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 14px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.96);
  font-size: 0.78rem;
  color: #334155;
  box-shadow: 0 8px 18px rgba(15, 45, 90, 0.05);
}

.sheet-metric-pill strong {
  color: #0f172a;
}

/* Marquee with Frosted Glass Tiles */
.sheet-marquee {
  display: flex;
  overflow: hidden;
  padding: 12px 0 26px;
  margin-bottom: 24px;
  mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
  -webkit-mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
}

#ourClientSheet.active .sheet-marquee-inner {
  animation-play-state: running;
}

.sheet-marquee-inner {
  display: flex;
  width: max-content;
  animation: scroll-left 36s linear infinite paused;
}

#ourClientSheet.active .sheet-marquee-inner:is(:hover, :focus-within) {
  animation-play-state: paused;
}

.sheet-marquee-group,
.sheet-marquee-pass {
  display: flex;
  align-items: stretch;
  gap: 16px;
  flex-shrink: 0;
}

.sheet-marquee-group {
  padding-right: 16px;
}

@keyframes scroll-left {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

.sheet-logo-tile {
  position: relative;
  width: 196px;
  min-height: 128px;
  padding: 16px 14px 14px;
  border-radius: 22px 32px 22px 22px;
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.88) 0%, rgba(232, 243, 254, 0.56) 100%);
  border: 1px solid rgba(255, 255, 255, 0.96);
  box-shadow: 0 12px 26px rgba(15, 45, 90, 0.06);
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  text-decoration: none;
  text-align: center;
  -webkit-user-select: none;
  user-select: none;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.sheet-logo-tile.is-clickable {
  cursor: pointer;
}

.sheet-logo-tile.is-static {
  cursor: default;
}

.sheet-logo-tile.is-clickable:hover,
.sheet-logo-tile.is-clickable:focus-visible {
  transform: translateY(-4px);
  border-color: #ffffff;
  box-shadow: 0 18px 36px rgba(20, 114, 255, 0.13);
}

.sheet-tile-ext {
  position: absolute;
  top: 10px;
  right: 10px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.88);
  color: #64748b;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.sheet-logo-tile.is-clickable:hover .sheet-tile-ext,
.sheet-logo-tile.is-clickable:focus-visible .sheet-tile-ext {
  background: #1472FF;
  color: #ffffff;
}

.sheet-logo-stage {
  height: 46px;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.sheet-logo-img {
  max-height: 40px;
  max-width: 136px;
  width: auto;
  object-fit: contain;
  filter: grayscale(100%) opacity(0.68);
  transition: filter 0.28s ease, transform 0.28s cubic-bezier(0.16, 1, 0.3, 1);
}

.sheet-logo-tile:hover .sheet-logo-img,
.sheet-logo-tile:focus-visible .sheet-logo-img {
  filter: grayscale(0%) opacity(1);
  transform: scale(1.05);
}

.sheet-logo-name {
  font-size: 0.74rem;
  font-weight: 700;
  color: #0f172a;
  line-height: 1.25;
  overflow-wrap: anywhere;
}

.sheet-logo-host {
  font-size: 0.66rem;
  font-weight: 600;
  color: #1472FF;
}

.sheet-logo-status {
  font-size: 0.66rem;
  font-weight: 600;
  color: #64748b;
}

/* Frosted Glass Testimonials Bento */
.sheet-bento {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.sheet-card {
  margin: 0;
  min-width: 0;
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.88) 0%, rgba(232, 243, 254, 0.56) 100%);
  border: 1px solid rgba(255, 255, 255, 0.96);
  border-radius: 22px 36px 22px 22px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
  box-shadow: 0 14px 32px rgba(15, 45, 90, 0.06);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.sheet-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 42px rgba(20, 114, 255, 0.1);
}

.sheet-card.large {
  grid-column: span 2;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.94) 0%, rgba(226, 240, 255, 0.72) 100%);
  border-radius: 26px 44px 26px 26px;
}

.sheet-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.sheet-quote-orb {
  width: 34px;
  height: 34px;
  border-radius: 11px;
  background: linear-gradient(135deg, #0ea5e9 0%, #1472FF 100%);
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.sheet-spotlight-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 11px;
  border-radius: 999px;
  background: rgba(20, 114, 255, 0.1);
  color: #1472FF;
  font-size: 0.72rem;
  font-weight: 700;
}

.sheet-review {
  margin: 0;
  font-size: 0.96rem;
  color: #1e293b;
  line-height: 1.7;
  font-weight: 500;
  overflow-wrap: anywhere;
}

.sheet-author {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-top: 12px;
  border-top: 1px solid rgba(148, 163, 184, 0.18);
}

.sheet-avatar {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: linear-gradient(135deg, #38bdf8 0%, #1472FF 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.05rem;
  color: #ffffff;
  font-weight: 700;
  flex-shrink: 0;
}

.sheet-author-info {
  min-width: 0;
}

.sheet-author-info h4 {
  margin: 0 0 2px;
  font-family: 'Fredoka', sans-serif;
  font-size: 0.96rem;
  color: #0f172a;
  overflow-wrap: anywhere;
}

.sheet-author-info p {
  margin: 0;
  font-size: 0.8rem;
  color: #64748b;
  overflow-wrap: anywhere;
}

@media (max-width: 767px) {
  #ourClientSheet {
    max-height: 88dvh;
    padding: 16px 18px 36px;
    border-radius: 28px 28px 0 0;
  }

  .sheet-bento {
    grid-template-columns: 1fr;
    gap: 14px;
  }

  .sheet-card,
  .sheet-card.large {
    grid-column: span 1;
    padding: 20px 18px;
  }

  .sheet-logo-tile {
    width: 170px;
    min-height: 118px;
  }
}

@media (prefers-reduced-motion: reduce) {
  #ourClientSheet,
  #ourClientSheetOverlay,
  .sheet-logo-tile,
  .sheet-logo-img,
  .sheet-card,
  .sheet-close-btn {
    transition: none !important;
  }

  .sheet-marquee {
    mask-image: none;
    -webkit-mask-image: none;
    overflow: visible;
  }

  .sheet-marquee-inner {
    animation: none !important;
    width: 100%;
    justify-content: center;
  }

  .sheet-marquee-group {
    padding-right: 0;
    width: 100%;
    justify-content: center;
  }

  .sheet-marquee-pass {
    flex-wrap: wrap;
    justify-content: center;
    width: 100%;
  }

  .is-clone {
    display: none !important;
  }

  .sheet-logo-tile.is-clickable:hover,
  .sheet-logo-tile.is-clickable:focus-visible,
  .sheet-card:hover {
    transform: none;
  }
}
</style>
