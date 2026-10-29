<template>
  <div id="world" ref="worldRef" :style="{ transform: `scale(${zoomScale})` }">
    <div class="grid-bg">
      <div ref="scannerHRef" class="scanner-h"></div>
      <div ref="scannerVRef" class="scanner-v"></div>
    </div>

    <div class="scene">
      <div class="isometric-container">
        <div
          id="text-container"
          ref="textContainerRef"
          :class="{ 'wave-hit': isWordHit }"
          :style="wordWidth ? { width: `${wordWidth}px`, left: `calc(50% - ${wordWidth / 2}px)` } : {}"
        >
          <!-- 3D Extruded Letters -->
          <div
            v-for="(metric, idx) in letters"
            :key="idx"
            class="letter-container"
            :class="[`char-${idx}`, { 'wave-hit-char': metric.hit }]"
            :style="{ left: `${metric.left}px`, width: `${metric.width}px` }"
          >
            <!-- Shadow Layer -->
            <div class="text-layer shadow-layer">
              <span
                style="letter-spacing: 0.05em; color: transparent; text-shadow: 0px 0px 20px rgba(20,114,255, 0.6), -30px 30px 50px rgba(0,240,255, 0.4), 20px -20px 50px rgba(11,87,208, 0.3);"
              >{{ metric.char }}</span>
            </div>

            <!-- Extrusion Layers (1..13) -->
            <div
              v-for="layer in extrusionLayers"
              :key="layer.step"
              class="text-layer"
              :style="{ transform: `translateZ(${layer.z}px)` }"
            >
              <div class="relative flex justify-center items-center w-full h-full">
                <span
                  :style="getInnerSpanStyle(metric, layer.color)"
                >{{ metric.char }}</span>
              </div>
            </div>

            <!-- Top Layer -->
            <div class="text-layer top-layer" :style="{ transform: `translateZ(${DEPTH}px)` }">
              <div class="relative flex justify-center items-center w-full h-full">
                <span :style="getTopSpanStyle(metric)">{{ metric.char }}</span>
              </div>
            </div>
          </div>

          <!-- Independent Container for Floating 3x2 Logo -->
          <div
            v-if="letters.length > 0"
            class="letter-container char-logo"
            :class="{ 'wave-hit-char': logoHit }"
            :style="{ left: `${logoLeft}px`, width: '46px' }"
          >
            <div class="text-layer shadow-layer"></div>
            <div
              v-for="layer in extrusionLayers"
              :key="`logo-${layer.step}`"
              class="text-layer"
              :style="{ transform: `translateZ(${layer.z}px)` }"
            >
              <div class="relative w-full h-full">
                <div class="floating-logo" style="top: 25px; left: 0;">
                  <div class="box-blank"></div>
                  <div style="background: #00c4d1;"></div>
                  <div style="background: #00c4d1;"></div>
                  <div style="background: #073a8c;"></div>
                  <div style="background: #0b57d0;"></div>
                  <div style="background: #00c4d1;"></div>
                </div>
              </div>
            </div>
            <div class="text-layer top-layer" :style="{ transform: `translateZ(${DEPTH}px)` }">
              <div class="relative w-full h-full">
                <div class="floating-logo" style="top: 25px; left: 0;">
                  <div class="box-blank"></div>
                  <div class="box-cyan"></div>
                  <div class="box-cyan"></div>
                  <div class="box-dark"></div>
                  <div class="box-blue"></div>
                  <div class="box-cyan"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Creative Scattered Menu -->
        <nav ref="menuContainerRef" class="scattered-menu">
          <NuxtLink to="/" class="menu-item" style="top: -60px; left: -20px; --rz: -10deg;">
            <span class="menu-indicator"></span>
            Beranda
          </NuxtLink>
          <NuxtLink to="/pricing" class="menu-item" style="bottom: -70px; left: 40px; --rz: 5deg;">
            <span class="menu-indicator"></span>
            Hosting Pricing
          </NuxtLink>
          <NuxtLink to="/portfolio" class="menu-item" style="top: -40px; right: -40px; --rz: 15deg;">
            <span class="menu-indicator"></span>
            Portfolio
          </NuxtLink>
          <a
            class="menu-item"
            style="bottom: -80px; right: 20px; --rz: -8deg; cursor: pointer;"
            @click.prevent="emit('open-contact')"
          >
            <span class="menu-indicator"></span>
            Contact Us
          </a>
          <a
            href="https://internship.icraftds.id/"
            target="_blank"
            class="menu-item"
            style="top: -90px; left: 180px; --rz: -5deg;"
          >
            <span class="menu-indicator"></span>
            Internship
          </a>
          <NuxtLink to="/about" class="menu-item" style="bottom: -110px; left: 260px; --rz: 8deg;">
            <span class="menu-indicator"></span>
            About
          </NuxtLink>
          <a
            href="#"
            class="menu-item"
            style="top: 20px; right: -100px; --rz: -14deg;"
            @click.prevent="emit('open-clients')"
          >
            <span class="menu-indicator"></span>
            Our Client
          </a>

          <!-- Social Media Icons -->
          <a
            href="https://instagram.com/icraft.ds"
            target="_blank"
            class="social-item"
            style="top: -120px; left: 120px; --rz: 8deg;"
            title="Instagram"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#E4405F"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="5" />
              <circle cx="17.5" cy="6.5" r="1.5" fill="#E4405F" stroke="none" />
            </svg>
          </a>
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            class="social-item"
            style="top: -180px; left: 260px; --rz: -5deg;"
            title="WhatsApp"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#25D366">
              <path
                d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"
              />
            </svg>
          </a>
          <a
            href="https://github.com/icraft"
            target="_blank"
            class="social-item"
            style="top: -100px; left: 420px; --rz: 12deg;"
            title="GitHub"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#333">
              <path
                d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"
              />
            </svg>
          </a>
          <a
            href="https://linkedin.com/company/icraft"
            target="_blank"
            class="social-item"
            style="top: -155px; left: 190px; --rz: -12deg;"
            title="LinkedIn"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="#0A66C2">
              <path
                d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
              />
            </svg>
          </a>
        </nav>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'

interface LetterMetric {
  char: string
  width: number
  left: number
  hit: boolean
  scanX: number
}

interface WaveItem {
  el: HTMLElement
  w: number
  h: number
  x: number
  y: number
  hit: boolean
}

const props = defineProps<{
  isSheetOpen: boolean
  zoomScale: number
}>()

const emit = defineEmits<{
  (e: 'open-contact'): void
  (e: 'open-clients'): void
  (e: 'update:zoomScale', val: number): void
  (e: 'zoom-activity'): void
}>()

const DEPTH = 35
const STEPS = 14
const TEXT_STR = 'iCraft'
const MASK_SVG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 140 50'%3E%3Cpath d='M 0 50 Q 70 38 140 15 Q 70 44 0 50 Z' fill='black' /%3E%3C/svg%3E"), linear-gradient(black, black)`

const extrusionLayers = Array.from({ length: STEPS - 1 }, (_, i) => {
  const s = i + 1
  const progress = s / STEPS
  const t = Math.sin(progress * Math.PI)
  const r = Math.round(11 + t * 9)
  const g = Math.round(87 + t * 27)
  const b = Math.round(208 + t * 47)
  return {
    step: s,
    z: Number(((s / STEPS) * DEPTH).toFixed(2)),
    color: `rgb(${r},${g},${b})`
  }
})

const worldRef = ref<HTMLElement | null>(null)
const scannerHRef = ref<HTMLElement | null>(null)
const scannerVRef = ref<HTMLElement | null>(null)
const textContainerRef = ref<HTMLElement | null>(null)
const menuContainerRef = ref<HTMLElement | null>(null)

const letters = ref<LetterMetric[]>([])
const wordWidth = ref(0)
const isWordHit = ref(false)
const logoHit = ref(false)

const logoLeft = computed(() => {
  const last = letters.value[letters.value.length - 1]
  return last ? last.left + last.width : 0
})

function getMaskStyles(metric: LetterMetric): Record<string, string> {
  if (metric.left >= 140) return {}
  return {
    WebkitMaskImage: MASK_SVG,
    WebkitMaskPosition: `${-metric.left}px calc(100% - 35px), 0 0`,
    WebkitMaskSize: '140px 50px, 100% 100%',
    WebkitMaskRepeat: 'no-repeat',
    WebkitMaskComposite: 'destination-out',
    maskComposite: 'exclude'
  }
}

function getInnerSpanStyle(metric: LetterMetric, color: string): Record<string, string> {
  return {
    color,
    letterSpacing: '0.05em',
    display: 'inline-block',
    ...getMaskStyles(metric)
  }
}

function getTopSpanStyle(metric: LetterMetric): Record<string, string> {
  const base: Record<string, string> =
    metric.char === 'i'
      ? {
          background: 'linear-gradient(to bottom, #00f0ff 0%, #00f0ff 32%, #1472FF 32%, #1472FF 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }
      : { color: '#1472FF' }
  return {
    ...base,
    letterSpacing: '0.05em',
    display: 'inline-block',
    ...getMaskStyles(metric)
  }
}

// Scanner & Camera state
let scanY = -0.1
let scanX = -0.1
let gridH = 0
let gridW = 0
let scannerRafId: number | null = null
let zoomRafId: number | null = null
let targetScale = 1.0
let currentScale = 1.0
const MIN_SCALE = 0.8
const MAX_SCALE = 1.2
const LERP_SPEED = 0.09

const waveData: WaveItem[] = []
let logoScanX = 0

function handleResize() {
  gridH = window.innerHeight * 3
  gridW = window.innerWidth * 3
}

function measureAndInit() {
  const hiddenWord = document.createElement('div')
  hiddenWord.style.cssText =
    'position: absolute; visibility: hidden; font-size: 160px; font-weight: 700; font-family: "Fredoka", sans-serif; letter-spacing: 0.05em; display: flex; white-space: pre;'
  TEXT_STR.split('').forEach((c) => {
    const s = document.createElement('span')
    s.textContent = c
    hiddenWord.appendChild(s)
  })
  document.body.appendChild(hiddenWord)

  const measured = Array.from(hiddenWord.children).map((el) => {
    const s = el as HTMLElement
    return {
      char: s.textContent || '',
      width: s.offsetWidth,
      left: s.offsetLeft
    }
  })
  document.body.removeChild(hiddenWord)

  const last = measured[measured.length - 1]
  const totalW = last ? last.left + last.width : 0
  wordWidth.value = totalW

  const containerLeft = 300 - totalW / 2
  letters.value = measured.map((m) => ({
    ...m,
    hit: false,
    scanX: containerLeft + m.left - 300 - 50
  }))
  logoScanX = containerLeft + totalW - 300 - 50

  if (menuContainerRef.value) {
    waveData.length = 0
    const interactiveItems = menuContainerRef.value.querySelectorAll('.menu-item, .social-item')
    interactiveItems.forEach((node) => {
      const el = node as HTMLElement
      waveData.push({
        el,
        w: el.offsetWidth,
        h: el.offsetHeight,
        x: el.offsetLeft - 300 - 50,
        y: el.offsetTop - 100,
        hit: false
      })
    })
  }
}

function updateScanners() {
  if (!props.isSheetOpen) {
    scanY += 0.0015
    if (scanY > 1.1) scanY = -0.1

    scanX += 0.001
    if (scanX > 1.1) scanX = -0.1

    if (scannerHRef.value && scannerVRef.value) {
      scannerHRef.value.style.transform = `translate3d(0, ${scanY * gridH}px, 0)`
      scannerVRef.value.style.transform = `translate3d(${scanX * gridW}px, 0, 0)`
    }

    const laserYLocal = scanY * gridH - gridH / 2
    const laserXLocal = scanX * gridW - gridW / 2

    // Horizontal scanner lifts whole word
    const hitH = laserYLocal > -180 && laserYLocal < 180
    if (hitH !== isWordHit.value) {
      isWordHit.value = hitH
    }

    // Menu items collision
    for (let i = 0; i < waveData.length; i++) {
      const wd = waveData[i]
      if (!wd) continue
      const pad = 80
      const hitMenuH = laserYLocal > wd.y - pad && laserYLocal < wd.y + wd.h + pad
      const hitMenuV = laserXLocal > wd.x - pad && laserXLocal < wd.x + wd.w + pad
      const hit = hitMenuH || hitMenuV
      if (hit !== wd.hit) {
        wd.hit = hit
        wd.el.classList.toggle('wave-hit', hit)
      }
    }

    // Vertical scanner lifts individual letters
    const charPad = 40
    for (let i = 0; i < letters.value.length; i++) {
      const item = letters.value[i]
      if (!item) continue
      const hitV = laserXLocal > item.scanX - charPad && laserXLocal < item.scanX + item.width + charPad
      if (hitV !== item.hit) {
        item.hit = hitV
      }
    }

    // Logo collision
    if (letters.value.length > 0) {
      const hitLogo = laserXLocal > logoScanX - charPad && laserXLocal < logoScanX + 46 + charPad
      if (hitLogo !== logoHit.value) {
        logoHit.value = hitLogo
      }
    }
  }

  scannerRafId = requestAnimationFrame(updateScanners)
}

function lerpZoom() {
  const diff = targetScale - currentScale
  if (Math.abs(diff) < 0.0003) {
    currentScale = targetScale
    emit('update:zoomScale', currentScale)
    zoomRafId = null
    return
  }
  currentScale += diff * LERP_SPEED
  emit('update:zoomScale', currentScale)
  zoomRafId = requestAnimationFrame(lerpZoom)
}

function handleWheel(e: WheelEvent) {
  if (props.isSheetOpen) return
  e.preventDefault()
  const delta = e.deltaMode === 1 ? e.deltaY * 20 : e.deltaY
  targetScale -= delta * 0.001
  targetScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, targetScale))
  emit('zoom-activity')
  if (!zoomRafId) zoomRafId = requestAnimationFrame(lerpZoom)
}

onMounted(() => {
  handleResize()
  window.addEventListener('resize', handleResize, { passive: true })
  window.addEventListener('wheel', handleWheel, { passive: false })

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      measureAndInit()
    })
  } else {
    setTimeout(measureAndInit, 150)
  }

  scannerRafId = requestAnimationFrame(updateScanners)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  window.removeEventListener('wheel', handleWheel)
  if (scannerRafId) cancelAnimationFrame(scannerRafId)
  if (zoomRafId) cancelAnimationFrame(zoomRafId)
})
</script>

<style scoped>
#world {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  transform-origin: center center;
  will-change: transform;
}

.grid-bg {
  position: absolute;
  top: -100%;
  left: -100%;
  width: 300%;
  height: 300%;
  background-image:
    linear-gradient(to right, #e5e5e5 1px, transparent 1px),
    linear-gradient(to bottom, #e5e5e5 1px, transparent 1px);
  background-size: 60px 60px;
  transform: rotateX(50deg) rotateZ(25deg);
  transform-origin: center;
  z-index: 1;
  overflow: hidden;
}

.scene {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2;
  perspective: 2000px;
}

.isometric-container {
  position: relative;
  transform: rotateX(50deg) rotateZ(25deg);
  transform-style: preserve-3d;
  width: 600px;
  height: 200px;
  margin-top: 0px;
  margin-left: -50px;
}

.text-layer {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 160px;
  font-weight: 700;
  transform-style: preserve-3d;
}

#text-container {
  position: absolute;
  height: 100%;
  transform-style: preserve-3d;
  --wave-word: 0px;
  transform: translateZ(var(--wave-word));
  transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
  will-change: transform;
}

#text-container.wave-hit {
  --wave-word: 45px;
}

.letter-container {
  position: absolute;
  height: 100%;
  transform-style: preserve-3d;
  --wave-char: 0px;
  transform: translateZ(var(--wave-char));
  transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
  will-change: transform;
}

.letter-container.wave-hit-char {
  --wave-char: 45px;
}

.shadow-layer {
  transform: translateZ(calc(-2px - var(--wave-word) - var(--wave-char))) translateX(-15px) translateY(15px);
  opacity: calc(0.8 - (var(--wave-word) + var(--wave-char)) * 0.008);
  transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.4s;
  will-change: transform, opacity;
}

.top-layer {
  -webkit-text-stroke: 1px rgba(255, 255, 255, 0.4);
  text-shadow: 0 0 8px rgba(20, 114, 255, 0.4);
  color: #1472FF;
}

.floating-logo {
  position: absolute;
  top: 25px;
  display: grid;
  grid-template-columns: 14px 14px 14px;
  gap: 2px;
}

.floating-logo div {
  width: 14px;
  height: 14px;
  border-radius: 2px;
}

.box-cyan {
  background: #00f0ff;
}

.box-blue {
  background: #1472FF;
}

.box-dark {
  background: #0b57d0;
}

.box-blank {
  background: transparent;
}

.scattered-menu {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  pointer-events: none;
  z-index: 100;
}

.scattered-menu .menu-item {
  position: absolute;
  pointer-events: auto;
  text-decoration: none;
  color: #475569;
  font-size: 16px;
  font-weight: 600;
  padding: 12px 24px;
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid rgba(255, 255, 255, 0.9);
  border-radius: 12px;
  transform-style: preserve-3d;
  transform: translateZ(2px) rotateZ(var(--rz, 0deg)) rotateX(0deg);
  transform-origin: bottom center;
  transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.3s, border-color 0.3s, box-shadow 0.3s, color 0.3s;
  box-shadow: -5px 5px 15px rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  gap: 10px;
  will-change: transform;
  white-space: nowrap;
}

.scattered-menu .menu-item.wave-hit {
  transform: translateZ(40px) rotateZ(var(--rz, 0deg)) rotateX(0deg);
  box-shadow: 0 20px 40px rgba(0, 240, 255, 0.3);
  border-color: rgba(0, 240, 255, 0.8);
  background: rgba(255, 255, 255, 0.8);
}

.scattered-menu .menu-item:hover {
  background: rgba(255, 255, 255, 0.95);
  color: #1472FF;
  border-color: #00f0ff;
  transform: translateZ(2px) rotateZ(var(--rz, 0deg)) rotateX(-90deg) !important;
  box-shadow: 0 15px 30px rgba(0, 240, 255, 0.2);
}

.menu-indicator {
  width: 8px;
  height: 8px;
  background: #94a3b8;
  border-radius: 50%;
  transition: 0.5s;
}

.scattered-menu .menu-item:hover .menu-indicator {
  background: #00f0ff;
  box-shadow: 0 0 10px #00f0ff;
  transform: scale(1.5);
}

.scattered-menu .social-item {
  position: absolute;
  pointer-events: auto;
  text-decoration: none;
  font-size: 18px;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(255, 255, 255, 0.95);
  border-radius: 50%;
  transform-style: preserve-3d;
  transform: translateZ(2px) rotateZ(var(--rz, 0deg)) rotateX(0deg);
  transform-origin: center center;
  transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.3s, border-color 0.3s, box-shadow 0.3s;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  will-change: transform;
}

.scattered-menu .social-item:hover {
  transform: translateZ(2px) rotateZ(var(--rz, 0deg)) rotateX(-90deg) !important;
  box-shadow: 0 12px 24px rgba(0, 240, 255, 0.25);
  border-color: #00f0ff;
}

.scattered-menu .social-item.wave-hit {
  transform: translateZ(40px) rotateZ(var(--rz, 0deg)) rotateX(0deg);
  box-shadow: 0 20px 40px rgba(0, 240, 255, 0.3);
  border-color: rgba(0, 240, 255, 0.8);
}

.scanner-h,
.scanner-v {
  position: absolute;
  top: 0;
  left: 0;
  background: rgba(0, 240, 255, 0.8);
  box-shadow: 0 0 15px #00f0ff, 0 0 30px #1472FF;
  transition: none;
  will-change: transform;
  contain: strict;
}

.scanner-h {
  width: 100%;
  height: 2px;
  transform: translate3d(0, -200px, 0);
}

.scanner-v {
  width: 2px;
  height: 100%;
  transform: translate3d(-200px, 0, 0);
}
</style>

