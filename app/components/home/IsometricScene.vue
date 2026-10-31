<template>
  <div id="world" ref="worldRef">
    <!-- 1. Background Isometric Grid & Laser Scanners — Placed at the very back (z-0) & flattened so 3D tilt never collides -->
    <div
      v-show="scrollProgress < 0.98"
      class="grid-stage fixed inset-0 pointer-events-none z-0 overflow-hidden"
      :style="{
        transform: `scale(${effectiveZoom})`,
        opacity: Math.max(0, 1 - (expandProgress ?? 0) * 1.2)
      }"
    >
      <div class="grid-bg" :style="{ transform: isoTransform }">
        <div ref="scannerHRef" class="scanner-h"></div>
        <div ref="scannerVRef" class="scanner-v"></div>
      </div>
    </div>

    <!-- 2. 3D iCraft Text Layer (z-[10]: sits in front of About Ice-Blue Backdrop z-[2], and right BEHIND 3D Crystal z-20!) -->
    <div
      v-show="(heroScrollOffset ?? 0) < viewportH"
      class="world-canvas fixed inset-0 pointer-events-none z-[10]"
      :style="{
        transform: `translate3d(0, ${-(heroScrollOffset ?? 0)}px, 0) scale(${effectiveZoom})`
      }"
    >
      <div class="scene">
        <div
          class="isometric-container"
          :style="{
            transform: isoTransform,
            marginLeft: `${-50 * (1 - scrollProgress)}px`
          }"
        >
          <div
            id="text-container"
            ref="textContainerRef"
            :class="{ 'wave-hit': isWordHit && scrollProgress < 0.5 }"
            :style="
              wordWidth
                ? {
                    width: `${wordWidth}px`,
                    left: `calc(50% - ${wordWidth / 2}px)`,
                    transition: scrollProgress > 0.05 ? 'none' : undefined,
                    transform: `translateZ(var(--wave-word)) translate3d(${-23 * (expandProgress ?? 0)}px, ${-scrollProgress * 20 - (expandProgress ?? 0) * 95}px, 0) scale(${textExpandScale})`
                  }
                : {}
            "
          >
            <!-- 3D Extruded Letters -->
            <div
              v-for="(metric, idx) in letters"
              :key="idx"
              class="letter-container"
              :class="[`char-${idx}`, { 'wave-hit-char': metric.hit && scrollProgress < 0.5 }]"
              :style="{ left: `${metric.left}px`, width: `${metric.width}px` }"
            >
              <!-- Shadow Layer (hidden once flat & expanding behind Crystal) -->
              <div v-show="scrollProgress < 0.98" class="text-layer shadow-layer">
                <span
                  style="letter-spacing: 0.05em; color: transparent; text-shadow: 0px 0px 20px rgba(20,114,255, 0.6), -30px 30px 50px rgba(0,240,255, 0.4), 20px -20px 50px rgba(11,87,208, 0.3);"
                >{{ metric.char }}</span>
              </div>

              <!-- Extrusion Layers (1..13, hidden once camera is 100% front-facing so scaling is 120fps) -->
              <div
                v-for="layer in extrusionLayers"
                v-show="scrollProgress < 0.98"
                :key="layer.step"
                class="text-layer"
                :style="{ transform: `translateZ(${layer.z}px)` }"
              >
                <div class="relative flex justify-center items-center w-full h-full">
                  <span :style="getInnerSpanStyle(metric, layer.color)">{{ metric.char }}</span>
                </div>
              </div>

              <!-- Top Layer -->
              <div class="text-layer top-layer" :style="{ transform: `translateZ(${DEPTH * (1 - (expandProgress ?? 0))}px)` }">
                <div class="relative flex justify-center items-center w-full h-full">
                  <span :style="getTopSpanStyle(metric)">{{ metric.char }}</span>
                </div>
              </div>
            </div>

            <!-- Independent Container for Floating 3x2 Logo -->
            <div
              v-if="letters.length > 0"
              class="letter-container char-logo"
              :class="{ 'wave-hit-char': logoHit && scrollProgress < 0.5 }"
              :style="{ left: `${logoLeft}px`, width: '46px' }"
            >
              <div v-show="scrollProgress < 0.98" class="text-layer shadow-layer"></div>
              <div
                v-for="layer in extrusionLayers"
                v-show="scrollProgress < 0.98"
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
              <div class="text-layer top-layer" :style="{ transform: `translateZ(${DEPTH * (1 - (expandProgress ?? 0))}px)` }">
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
        </div>
      </div>
    </div>

    <!-- 3. Interactive Morphing Layer: Scattered 3D Menu -> Top Navbar & Left Social Dock (z-30) -->
    <div class="scene nav-scene pointer-events-none" :style="{ transform: `scale(${effectiveZoom})` }">
      <div
        class="isometric-container pointer-events-none"
        :style="{
          transform: isoTransform,
          marginLeft: `${-50 * (1 - scrollProgress)}px`
        }"
      >
        <nav ref="menuContainerRef" class="scattered-menu">
          <!-- Menu Items (Morph from scattered 3D positions to Top Navbar) -->
          <template v-for="(item, idx) in menuItems" :key="item.label">
            <NuxtLink
              v-if="item.to"
              :to="item.to"
              class="menu-item"
              :class="{
                'wave-hit': item.hit && scrollProgress < 0.25,
                'navbar-mode': scrollProgress > 0.75
              }"
              :style="getMenuItemStyle(item, idx)"
            >
              <span class="menu-indicator"></span>
              {{ item.label }}
            </NuxtLink>
            <a
              v-else
              :href="item.href || '#'"
              :target="item.external ? '_blank' : undefined"
              class="menu-item"
              :class="{
                'wave-hit': item.hit && scrollProgress < 0.25,
                'navbar-mode': scrollProgress > 0.75
              }"
              :style="getMenuItemStyle(item, idx)"
              @click="handleMenuClick($event, item)"
            >
              <span class="menu-indicator"></span>
              {{ item.label }}
            </a>
          </template>

          <!-- Social Media Icons (Morph from scattered 3D positions to Left Sidebar Dock) -->
          <a
            v-for="(soc, idx) in socialItems"
            :key="soc.title"
            :href="soc.href"
            target="_blank"
            class="social-item"
            :class="{
              'wave-hit': soc.hit && scrollProgress < 0.25,
              'dock-mode': scrollProgress > 0.75
            }"
            :title="soc.title"
            :style="getSocialItemStyle(soc, idx)"
          >
            <!-- Instagram -->
            <svg
              v-if="soc.id === 'ig'"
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
            <!-- WhatsApp -->
            <svg v-else-if="soc.id === 'wa'" width="20" height="20" viewBox="0 0 24 24" fill="#25D366">
              <path
                d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"
              />
            </svg>
            <!-- GitHub -->
            <svg v-else-if="soc.id === 'gh'" width="20" height="20" viewBox="0 0 24 24" fill="#333">
              <path
                d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"
              />
            </svg>
            <!-- LinkedIn -->
            <svg v-else width="18" height="18" viewBox="0 0 24 24" fill="#0A66C2">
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
import { ref, reactive, computed, onMounted, onUnmounted } from 'vue'

interface LetterMetric {
  char: string
  width: number
  left: number
  hit: boolean
  scanX: number
}

interface MenuItemConfig {
  label: string
  to?: string
  href?: string
  external?: boolean
  action?: 'top' | 'about' | 'contact' | 'clients'
  // Initial scattered coordinates relative to 600x200 isometric-container
  x0: number
  y0: number
  rz0: number
  // Target Z rotation in Navbar mode (0deg default, 40deg downward for Portfolio)
  rzTarget?: number
  // Custom transform-origin in Navbar mode (left indicator dot for Portfolio)
  navOrigin?: string
  // Measured width of button for uniform Navbar spacing
  measuredW: number
  // Calculated left position in Navbar mode
  navLeft: number
  hit: boolean
}

interface SocialItemConfig {
  id: 'ig' | 'wa' | 'gh' | 'in'
  title: string
  href: string
  x0: number
  y0: number
  rz0: number
  hit: boolean
}

const props = defineProps<{
  isSheetOpen: boolean
  zoomScale: number
  scrollProgress: number
  expandProgress?: number
  heroScrollOffset?: number
}>()

const emit = defineEmits<{
  (e: 'open-contact'): void
  (e: 'open-clients'): void
  (e: 'scroll-to-top'): void
  (e: 'scroll-to-about'): void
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

const viewportW = ref(1280)
const viewportH = ref(800)

// Camera POV interpolation: rotateX(50deg -> 0deg), rotateZ(25deg -> 0deg)
const isoTransform = computed(() => {
  const p = props.scrollProgress
  const rx = (50 * (1 - p)).toFixed(2)
  const rz = (25 * (1 - p)).toFixed(2)
  return `rotateX(${rx}deg) rotateZ(${rz}deg)`
})

// Blend pinch zoom back to 1.0 as user scrolls into navbar/page mode
const effectiveZoom = computed(() => {
  return props.zoomScale * (1 - props.scrollProgress) + 1 * props.scrollProgress
})

// Scale up the 3D iCraft word once buttons are docked at top/side so it becomes the giant backdrop behind the 3D Crystal
const textExpandScale = computed(() => {
  const ep = props.expandProgress ?? 0
  if (ep <= 0) return 1
  const maxExtraScale = Math.min(1.25, Math.max(0.45, (viewportW.value * 0.78) / 520 - 1))
  return Number((1 + ep * maxExtraScale).toFixed(3))
})

// Menu items with exact original scattered positions (x0, y0, rz0) and dynamic uniform Navbar layout
const menuItems = reactive<MenuItemConfig[]>([
  { label: 'Beranda', action: 'top', x0: -20, y0: -60, rz0: -10, measuredW: 118, navLeft: -185, hit: false },
  { label: 'About', action: 'about', x0: 260, y0: 262, rz0: 8, measuredW: 102, navLeft: -51, hit: false },
  { label: 'Hosting Pricing', to: '/pricing', x0: 40, y0: 222, rz0: 5, measuredW: 168, navLeft: 67, hit: false },
  {
    label: 'Portfolio',
    to: '/portfolio',
    x0: 500,
    y0: -40,
    rz0: 15,
    rzTarget: 40,
    navOrigin: '25px 50%',
    measuredW: 120,
    navLeft: 251,
    hit: false
  },
  { label: 'Internship', href: 'https://internship.icraftds.id/', external: true, x0: 180, y0: -90, rz0: -5, measuredW: 130, navLeft: 367, hit: false },
  { label: 'Our Client', action: 'clients', x0: 560, y0: 20, rz0: -14, measuredW: 130, navLeft: 513, hit: false },
  { label: 'Contact Us', action: 'contact', x0: 440, y0: 232, rz0: -8, measuredW: 136, navLeft: 659, hit: false }
])

// Social items with exact original scattered positions -> Left Sidebar Dock
const socialItems = reactive<SocialItemConfig[]>([
  { id: 'ig', title: 'Instagram', href: 'https://instagram.com/icraft.ds', x0: 120, y0: -120, rz0: 8, hit: false },
  { id: 'wa', title: 'WhatsApp', href: 'https://wa.me/6281234567890', x0: 260, y0: -180, rz0: -5, hit: false },
  { id: 'gh', title: 'GitHub', href: 'https://github.com/icraft', x0: 420, y0: -100, rz0: 12, hit: false },
  { id: 'in', title: 'LinkedIn', href: 'https://linkedin.com/company/icraft', x0: 190, y0: -155, rz0: -12, hit: false }
])

function computeNavPositions() {
  if (menuContainerRef.value) {
    const els = menuContainerRef.value.querySelectorAll<HTMLElement>('.menu-item')
    els.forEach((el, idx) => {
      const item = menuItems[idx]
      if (item && el.offsetWidth > 0) {
        item.measuredW = el.offsetWidth
      }
    })
  }

  const gap = viewportW.value < 1024 ? 10 : 16
  // For Portfolio (tilted 40deg downward around the left dot at 25px), use its horizontal projection width so adjacent gap stays uniform
  const effectiveWidths = menuItems.map((m) =>
    m.rzTarget ? Math.round(25 + (m.measuredW - 25) * 0.78) : m.measuredW
  )
  const totalW =
    effectiveWidths.reduce((acc, w) => acc + w, 0) + gap * (menuItems.length - 1)

  // Center all 7 navbar items around x = 300 (center of 600px .isometric-container)
  let cursorX = 300 - totalW / 2
  menuItems.forEach((m, idx) => {
    m.navLeft = cursorX
    cursorX += (effectiveWidths[idx] ?? m.measuredW) + gap
  })
}

function getMenuItemStyle(item: MenuItemConfig, _idx: number): Record<string, string> {
  const p = props.scrollProgress
  const targetX = item.navLeft
  const targetY = 100 - viewportH.value / 2 + 22
  const x = item.x0 + (targetX - item.x0) * p
  const y = item.y0 + (targetY - item.y0) * p
  const targetRz = item.rzTarget ?? 0
  const rz = item.rz0 + (targetRz - item.rz0) * p

  const style: Record<string, string> = {
    left: `${x}px`,
    top: `${y}px`,
    '--rz': `${rz}deg`
  }

  if (item.navOrigin && p > 0.1) {
    style.transformOrigin = item.navOrigin
  }

  return style
}

function getSocialItemStyle(soc: SocialItemConfig, idx: number): Record<string, string> {
  const p = props.scrollProgress
  // Move smoothly to the left side of the viewport (vertical dock centered on left)
  const targetX = 300 - viewportW.value / 2 + 24
  const targetY = 100 + (idx - 1.5) * 56 - 22
  const x = soc.x0 + (targetX - soc.x0) * p
  const y = soc.y0 + (targetY - soc.y0) * p
  const rz = soc.rz0 * (1 - p)

  return {
    left: `${x}px`,
    top: `${y}px`,
    '--rz': `${rz}deg`
  }
}

function handleMenuClick(e: MouseEvent, item: MenuItemConfig) {
  if (item.external) return
  e.preventDefault()
  if (item.action === 'contact') emit('open-contact')
  else if (item.action === 'clients') emit('open-clients')
  else if (item.action === 'about') emit('scroll-to-about')
  else if (item.action === 'top') emit('scroll-to-top')
}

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

// Scanner & Pinch-Zoom state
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

let logoScanX = 0
let initialPinchDistance: number | null = null
let initialPinchScale = 1.0

function handleResize() {
  viewportW.value = window.innerWidth
  viewportH.value = window.innerHeight
  gridH = window.innerHeight * 3
  gridW = window.innerWidth * 3
  computeNavPositions()
}

function measureAndInit() {
  computeNavPositions()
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
}

function updateScanners() {
  // Pause scanner calculations when bottom sheet is open or when user has scrolled down into About page
  if (!props.isSheetOpen && props.scrollProgress < 0.95) {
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

    // Menu items collision (only when near isometric state)
    const pad = 80
    for (let i = 0; i < menuItems.length; i++) {
      const m = menuItems[i]
      if (!m) continue
      const wx = m.x0 - 300 - 50
      const wy = m.y0 - 100
      const hitMenuH = laserYLocal > wy - pad && laserYLocal < wy + 48 + pad
      const hitMenuV = laserXLocal > wx - pad && laserXLocal < wx + 140 + pad
      const hit = hitMenuH || hitMenuV
      if (hit !== m.hit) m.hit = hit
    }

    // Social items collision
    for (let i = 0; i < socialItems.length; i++) {
      const s = socialItems[i]
      if (!s) continue
      const wx = s.x0 - 300 - 50
      const wy = s.y0 - 100
      const hitSocH = laserYLocal > wy - pad && laserYLocal < wy + 44 + pad
      const hitSocV = laserXLocal > wx - pad && laserXLocal < wx + 44 + pad
      const hit = hitSocH || hitSocV
      if (hit !== s.hit) s.hit = hit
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

// Trackpad Pinch-to-Zoom ONLY (wheel with ctrlKey = pinch gesture on macOS/Windows trackpads)
function handleWheelPinch(e: WheelEvent) {
  if (!e.ctrlKey || props.isSheetOpen) return
  e.preventDefault()
  targetScale -= e.deltaY * 0.008
  targetScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, targetScale))
  emit('zoom-activity')
  if (!zoomRafId) zoomRafId = requestAnimationFrame(lerpZoom)
}

// Touch 2-finger Pinch-to-Zoom
function getTouchDistance(e: TouchEvent) {
  const t0 = e.touches[0]
  const t1 = e.touches[1]
  if (!t0 || !t1) return 0
  return Math.hypot(t0.clientX - t1.clientX, t0.clientY - t1.clientY)
}

function handleTouchStart(e: TouchEvent) {
  if (e.touches.length === 2 && !props.isSheetOpen) {
    initialPinchDistance = getTouchDistance(e)
    initialPinchScale = targetScale
  }
}

function handleTouchMove(e: TouchEvent) {
  if (e.touches.length === 2 && !props.isSheetOpen) {
    if (e.cancelable) e.preventDefault()
    if (!initialPinchDistance) {
      initialPinchDistance = getTouchDistance(e)
      initialPinchScale = targetScale
      return
    }
    const dist = getTouchDistance(e)
    if (dist > 0) {
      const ratio = dist / initialPinchDistance
      targetScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, initialPinchScale * ratio))
      emit('zoom-activity')
      if (!zoomRafId) zoomRafId = requestAnimationFrame(lerpZoom)
    }
  }
}

function handleTouchEnd(e: TouchEvent) {
  if (e.touches.length < 2) {
    initialPinchDistance = null
  }
}

onMounted(() => {
  handleResize()
  window.addEventListener('resize', handleResize, { passive: true })
  window.addEventListener('wheel', handleWheelPinch, { passive: false })
  window.addEventListener('touchstart', handleTouchStart, { passive: true })
  window.addEventListener('touchmove', handleTouchMove, { passive: false })
  window.addEventListener('touchend', handleTouchEnd, { passive: true })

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
  window.removeEventListener('wheel', handleWheelPinch)
  window.removeEventListener('touchstart', handleTouchStart)
  window.removeEventListener('touchmove', handleTouchMove)
  window.removeEventListener('touchend', handleTouchEnd)
  if (scannerRafId) cancelAnimationFrame(scannerRafId)
  if (zoomRafId) cancelAnimationFrame(zoomRafId)
})
</script>

<style scoped>
.grid-stage {
  transform-origin: center center;
  isolation: isolate;
  contain: paint;
  z-index: 0;
  will-change: transform, opacity;
}

.world-canvas {
  transform-origin: center center;
  isolation: isolate;
  contain: paint;
  z-index: 10;
  will-change: transform, opacity;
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
  transform-origin: center;
  z-index: 0;
  overflow: hidden;
  will-change: transform;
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

.nav-scene {
  position: fixed;
  inset: 0;
  z-index: 30;
}

.isometric-container {
  position: relative;
  transform-style: preserve-3d;
  width: 600px;
  height: 200px;
  margin-top: 0px;
  will-change: transform;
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
  font-size: 15px;
  font-weight: 600;
  padding: 10px 20px;
  background: rgba(255, 255, 255, 0.88);
  border: 1px solid rgba(255, 255, 255, 0.95);
  border-radius: 12px;
  transform-style: preserve-3d;
  transform: translateZ(2px) rotateZ(var(--rz, 0deg)) rotateX(0deg);
  transform-origin: bottom center;
  transition: transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.3s, border-color 0.3s, box-shadow 0.3s, color 0.3s;
  box-shadow: -5px 5px 15px rgba(0, 0, 0, 0.08);
  display: flex;
  align-items: center;
  gap: 8px;
  will-change: transform, left, top;
  white-space: nowrap;
}

.scattered-menu .menu-item.navbar-mode {
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(12px);
  border-color: rgba(226, 232, 240, 0.9);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
  border-radius: 999px;
}

.scattered-menu .menu-item.wave-hit {
  transform: translateZ(40px) rotateZ(var(--rz, 0deg)) rotateX(0deg);
  box-shadow: 0 20px 40px rgba(0, 240, 255, 0.3);
  border-color: rgba(0, 240, 255, 0.8);
  background: rgba(255, 255, 255, 0.85);
}

.scattered-menu .menu-item:hover {
  background: rgba(255, 255, 255, 0.98);
  color: #1472FF;
  border-color: #00f0ff;
  transform: translateZ(2px) rotateZ(var(--rz, 0deg)) rotateX(-90deg) !important;
  box-shadow: 0 15px 30px rgba(0, 240, 255, 0.2);
}

/* When docked in Top Navbar mode, hover lifts gently while preserving any custom tilt (e.g. Portfolio 40deg) */
.scattered-menu .menu-item.navbar-mode:hover {
  transform: translateZ(2px) rotateZ(var(--rz, 0deg)) translateY(-2px) scale(1.04) !important;
  box-shadow: 0 8px 25px rgba(20, 114, 255, 0.18);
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
  transition: transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.3s, border-color 0.3s, box-shadow 0.3s;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  will-change: transform, left, top;
}

.scattered-menu .social-item.dock-mode {
  background: rgba(255, 255, 255, 0.95);
  border-color: rgba(226, 232, 240, 0.9);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);
}

.scattered-menu .social-item:hover {
  transform: translateZ(2px) rotateZ(var(--rz, 0deg)) rotateX(-90deg) !important;
  box-shadow: 0 12px 24px rgba(0, 240, 255, 0.25);
  border-color: #00f0ff;
}

.scattered-menu .social-item.dock-mode:hover {
  transform: translateX(4px) scale(1.1) !important;
  box-shadow: 0 8px 20px rgba(20, 114, 255, 0.2);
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
