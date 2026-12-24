<template>
  <div
    id="world"
    :class="{ 'dock-only': dockedOnly, 'dock-measuring': dockedOnly && !dockReady }"
    :style="{ '--dock-height': dockHeight ? `${dockHeight}px` : undefined }"
  >
    <!-- 1. Background Isometric Grid & Laser Scanners — Full-viewport container so grid never clips into a box -->
    <div
      v-if="!dockedOnly"
      v-show="scrollProgress < 0.98"
      class="grid-stage fixed inset-0 pointer-events-none z-0 overflow-hidden"
      :style="{
        opacity: Math.max(0, 1 - (expandProgress ?? 0) * 1.2)
      }"
    >
      <!-- Zoom wrapper mirrors .world-canvas exactly (2D scale outside the perspective) so grid, laser, letters & buttons share one projection -->
      <div class="grid-zoom" :style="{ transform: `scale(${effectiveZoom})` }">
        <div class="grid-bg" :style="{ transform: isoTransform }">
          <div ref="scannerHRef" class="scanner-h"></div>
          <div ref="scannerVRef" class="scanner-v"></div>
        </div>
      </div>
    </div>

    <!-- 2. 3D iCraft Text Layer (z-[10]: sits in front of About Ice-Blue Backdrop z-[2], and right BEHIND 3D Crystal z-20!) -->
    <div
      v-if="!dockedOnly && showWord && letters.length && (heroScrollOffset ?? 0) < viewportH"
      class="world-canvas fixed inset-0 pointer-events-none z-[10]"
      :class="{ 'is-flat-stage': scrollProgress >= 0.95 }"
      :style="{
        transform: `translate3d(0, ${-(heroScrollOffset ?? 0)}px, 0) scale(${worldCanvasScale})`
      }"
    >
      <div class="scene">
        <div
          class="isometric-container"
          :style="
            scrollProgress >= 0.95
              ? undefined
              : {
                  transform: isoTransform
                }
          "
        >
          <div
            id="text-container"
            :class="{ 'wave-hit': isWordHit && scrollProgress < 0.05 }"
            :style="
              wordWidth
                ? {
                    width: `${wordWidth}px`,
                    left: `calc(50% - ${(wordWidth + 46) / 2}px)`,
                    transition: scrollProgress > 0.02 ? 'none' : undefined,
                    transform:
                      (expandProgress ?? 0) > 0
                        ? `translate3d(0, ${-(expandProgress ?? 0) * 115}px, 0) scale(${textExpandScale})`
                        : undefined
                  }
                : {}
            "
          >
            <!-- 3D Extruded Letters -->
            <div
              v-for="(metric, idx) in letters"
              :key="idx"
              class="letter-container"
              :class="[`char-${idx}`, { 'wave-hit-char': metric.hit && scrollProgress < 0.05 }]"
              :style="{ left: `${metric.left}px`, width: `${metric.width}px` }"
            >
              <!-- Shadow Layer (hidden once flat & expanding behind Crystal) -->
              <div v-show="scrollProgress < 0.94" class="text-layer shadow-layer" :style="{ opacity: shadowOpacity }">
                <span
                  style="letter-spacing: 0.05em; color: transparent; text-shadow: 0px 0px 20px rgba(20,114,255, 0.6), -30px 30px 50px rgba(0,240,255, 0.4), 20px -20px 50px rgba(11,87,208, 0.3);"
                >{{ metric.char }}</span>
              </div>

              <!-- Extrusion Layers (1..13, hidden once camera is front-facing so scaling is 120fps) -->
              <div
                v-for="layer in sceneLayers"
                v-show="scrollProgress < 0.94"
                :key="layer.step"
                class="text-layer"
                :style="{ transform: `translateZ(${layer.z}px)` }"
              >
                <div class="relative flex justify-center items-center w-full h-full">
                  <span :style="metric.innerStyles[layer.step - 1]">{{ metric.char }}</span>
                </div>
              </div>

              <!-- Top Layer -->
              <div class="text-layer top-layer" :style="{ transform: `translateZ(${DEPTH * (1 - (expandProgress ?? 0))}px)` }">
                <div class="relative flex justify-center items-center w-full h-full">
                  <span :style="metric.topStyle">{{ metric.char }}</span>
                </div>
              </div>
            </div>

            <!-- Independent Container for Floating 3x2 Logo -->
            <div
              v-if="letters.length > 0"
              class="letter-container char-logo"
              :class="{ 'wave-hit-char': logoHit && scrollProgress < 0.05 }"
              :style="{ left: `${logoLeft}px`, width: '46px' }"
            >
              <div v-show="scrollProgress < 0.94" class="text-layer shadow-layer"></div>
              <div
                v-for="layer in sceneLayers"
                v-show="scrollProgress < 0.94"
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

    <div v-if="dockHeight && scrollProgress >= 0.94" class="home-nav-frost" aria-hidden="true"></div>

    <!-- Scattered menu that docks into the top navbar as the camera flattens. -->
    <div
      class="scene nav-scene pointer-events-none"
      :class="{ 'navbar-docked': scrollProgress >= 0.95 }"
      :style="scrollProgress >= 0.95 ? undefined : { transform: `scale(${effectiveZoom})` }"
    >
      <div
        class="isometric-container pointer-events-none"
        :style="
          scrollProgress >= 0.95
            ? undefined
            : {
                transform: isoTransform
              }
        "
      >
        <nav
          ref="menuContainerRef"
          class="scattered-menu"
          aria-label="Navigasi utama"
          :class="{ 'scrolling-active': scrollProgress > 0.01 && scrollProgress < 0.98 }"
          :style="{ '--thick': (1 - camP).toFixed(3) }"
        >
          <!-- Menu Items (Morph from scattered 3D positions to Top Navbar using 100% GPU translate3d) -->
          <template v-for="(item, idx) in menuItems" :key="item.label">
            <NuxtLink
              v-if="item.to"
              :to="item.to"
              class="menu-item"
              :class="{
                'wave-hit': item.hit && scrollProgress < 0.05,
                'navbar-mode': scrollProgress >= 0.95
              }"
              :style="menuItemStyles[idx]"
            >
              <span
                v-for="n in dockedOnly ? 0 : 6"
                :key="n"
                class="mi-layer"
                :class="{ 'mi-layer-base': n === 6 }"
                :style="{ transform: `translateZ(calc(var(--thick, 1) * ${-n * ([1, 2.5, 1.5, 3.5, 2, 3, 1.25, 2.75][idx % 8] as number)}px - ${n * 0.4}px))` }"
                aria-hidden="true"
              ></span>
              <span class="mi-label">{{ item.label }}</span>
            </NuxtLink>
            <a
              v-else
              :href="item.href || '#'"
              :target="item.external ? '_blank' : undefined"
              class="menu-item"
              :class="{
                'wave-hit': item.hit && scrollProgress < 0.05,
                'navbar-mode': scrollProgress >= 0.95
              }"
              :style="menuItemStyles[idx]"
              @click="handleMenuClick($event, item)"
            >
              <span
                v-for="n in dockedOnly ? 0 : 6"
                :key="n"
                class="mi-layer"
                :class="{ 'mi-layer-base': n === 6 }"
                :style="{ transform: `translateZ(calc(var(--thick, 1) * ${-n * ([1, 2.5, 1.5, 3.5, 2, 3, 1.25, 2.75][idx % 8] as number)}px - ${n * 0.4}px))` }"
                aria-hidden="true"
              ></span>
              <span class="mi-label">{{ item.label }}</span>
            </a>
          </template>

          <!-- Social Media Dock Group (Merges from scattered 3D into 1 button, expands on click) -->
          <div class="social-dock-group">
            <!-- Master Merged Social Button -->
            <button
              type="button"
              class="social-master-trigger"
              :class="{
                'is-expanded': isSocialExpanded,
                'dock-mode': scrollProgress >= 0.95,
                'is-dragging': isDraggingSocial,
                'is-right-dock': isSocialRightSide
              }"
              :style="masterSocialTriggerStyle"
              :title="isSocialExpanded ? 'Tutup Media Sosial' : 'Media Sosial (Tahan & Geser)'"
              aria-label="Media Sosial"
              :aria-expanded="isSocialExpanded"
              @pointerdown="onSocialPointerDown"
              @pointermove="onSocialPointerMove"
              @pointerup="onSocialPointerUp"
              @pointercancel="onSocialPointerUp"
              @click="toggleSocialMenu"
            >
              <!-- Collapsed: Share Nodes Icon -->
              <svg
                v-if="!isSocialExpanded"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#1472FF"
                stroke-width="2.2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="trigger-icon"
              >
                <circle cx="18" cy="5" r="3" />
                <circle cx="6" cy="12" r="3" />
                <circle cx="18" cy="19" r="3" />
                <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
              </svg>
              <!-- Expanded: Close (X) Icon -->
              <svg
                v-else
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#475569"
                stroke-width="2.5"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="trigger-icon"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
              <span v-if="!isSocialExpanded && scrollProgress >= 0.95" class="social-tooltip">Media Sosial</span>
            </button>

            <!-- Social Media Buttons (Morph from scattered 3D -> Merged Anchor -> Pop out on click) -->
            <a
              v-for="(soc, idx) in socialItems"
              :key="soc.title"
              :href="soc.href"
              target="_blank"
              rel="noopener noreferrer"
              class="social-item"
              :class="{
                'wave-hit': soc.hit && scrollProgress < 0.05,
                'dock-mode': scrollProgress >= 0.95,
                'is-dragging': isDraggingSocial,
                'is-right-dock': isSocialRightSide
              }"
              :title="soc.title"
              :aria-label="soc.title"
              :tabindex="scrollProgress >= 0.95 && !isSocialExpanded ? -1 : undefined"
              :style="socialItemStyles[idx]"
            >
              <span
                v-for="n in dockedOnly ? 0 : 6"
                :key="n"
                class="si-layer"
                :class="{ 'si-layer-base': n === 6 }"
                :style="{ transform: `translateZ(calc(var(--thick, 1) * ${-n * ([1.5, 3.5, 1, 2.5][idx % 4] as number)}px - ${n * 0.4}px))` }"
                aria-hidden="true"
              ></span>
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
              <!-- LinkedIn -->
              <svg v-else width="18" height="18" viewBox="0 0 24 24" fill="#0A66C2">
                <path
                  d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
                />
              </svg>
              <span v-if="isSocialExpanded && scrollProgress >= 0.95" class="social-tooltip">{{ soc.title }}</span>
            </a>
          </div>
        </nav>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, watch, onMounted, onUnmounted } from 'vue'

interface LetterMetric {
  char: string
  width: number
  left: number
  hit: boolean
  scanX: number
  innerStyles: Record<string, string>[]
  topStyle: Record<string, string>
}

interface MenuItemConfig {
  label: string
  to?: string
  href?: string
  external?: boolean
  action?: 'top' | 'contact' | 'clients'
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
  // Calculated left & top offset in Navbar mode
  navLeft: number
  navTopOffset: number
  hit: boolean
}

interface SocialItemConfig {
  id: 'ig' | 'wa' | 'in'
  title: string
  href: string
  x0: number
  y0: number
  rz0: number
  hit: boolean
}

const props = withDefaults(defineProps<{
  dockedOnly?: boolean
  isSheetOpen?: boolean
  showWord?: boolean
  zoomScale?: number
  scrollProgress?: number
  expandProgress?: number
  heroScrollOffset?: number
}>(), {
  isSheetOpen: false,
  showWord: false,
  zoomScale: 1,
  scrollProgress: 1
})

const emit = defineEmits<{
  (e: 'open-contact'): void
  (e: 'open-clients'): void
  (e: 'scroll-to-top'): void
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
const dockHeight = ref(0)
const dockReady = ref(false)
const dockTop = computed(() => viewportW.value < 768 ? 12 : 22)
const mobileSecondRowOffset = 34
const sceneLayers = computed(() => viewportW.value < 768
  ? extrusionLayers.filter(layer => layer.step % 2 === 1)
  : extrusionLayers)

// Camera/menu progress: reaches 1 exactly at the 0.95 dock snap (so the 3D -> flat swap is invisible),
// with a smootherstep ease so the tilt and pill travel accelerate and settle gently
const camP = computed(() => {
  const t = Math.min(1, Math.max(0, props.scrollProgress / 0.95))
  return t * t * t * (t * (t * 6 - 15) + 10)
})

// Glow under the letters fades out gradually instead of vanishing at the 0.94 swap
const shadowOpacity = computed(() => {
  const t = Math.min(1, Math.max(0, (props.scrollProgress - 0.5) / 0.44))
  return Number((1 - t * t * (3 - 2 * t)).toFixed(3))
})

// Camera POV interpolation: rotateX(50deg -> 0deg), rotateZ(25deg -> 0deg)
const isoTransform = computed(() => {
  const p = camP.value
  const rx = (50 * (1 - p)).toFixed(2)
  const rz = (25 * (1 - p)).toFixed(2)
  return `rotateX(${rx}deg) rotateZ(${rz}deg)`
})

// Responsive base scale so the 3D scene & scattered buttons fit completely on mobile screens
const baseIsoScale = computed(() => {
  if (viewportW.value < 768) {
    return Math.min(1, Math.max(0.44, (viewportW.value - 34) / 635))
  }
  if (viewportW.value < 1024) {
    return Math.min(1, (viewportW.value - 32) / 960)
  }
  return 1
})

// Blend (pinchZoom * baseIsoScale) back to 1.0 as user scrolls into navbar/page mode
const effectiveZoom = computed(() => {
  const p = camP.value
  return Number((props.zoomScale * baseIsoScale.value * (1 - p) + 1 * p).toFixed(3))
})

// Outer 2D scale for .world-canvas so 3D extrusion layers inside preserve-3d never rescale while rotating
const worldCanvasScale = computed(() => {
  const isMobile = viewportW.value < 768
  const baseW = (wordWidth.value || 480) + 46
  const mobileTarget = Math.min(1, (viewportW.value * 0.78) / baseW)
  const endScale = isMobile ? mobileTarget : 1
  const p = camP.value
  return Number((props.zoomScale * baseIsoScale.value * (1 - p) + endScale * p).toFixed(3))
})

// Scale the flat iCraft word only during Phase 2 (expandProgress > 0, once 3D extrusion layers are hidden)
const textExpandScale = computed(() => {
  const ep = props.expandProgress ?? 0
  if (ep <= 0) return 1
  const isMobile = viewportW.value < 768
  const baseW = (wordWidth.value || 480) + 46
  const startScale = isMobile ? Math.min(1, (viewportW.value * 0.78) / baseW) : 1
  const targetScale = isMobile
    ? Math.min(1, (viewportW.value * 0.88) / baseW) / startScale
    : Math.min(2.2, Math.max(1.2, (viewportW.value * 0.78) / 520))
  const finalScale = 1 + (targetScale - 1) * ep
  return Number(finalScale.toFixed(3))
})

const { settings } = useCms()

// Menu items with exact original scattered positions (x0, y0, rz0) and dynamic uniform Navbar layout
const menuItems = reactive<MenuItemConfig[]>([
  { label: 'Beranda', action: 'top', x0: -20, y0: -60, rz0: -10, measuredW: 118, navLeft: -185, navTopOffset: 0, hit: false },
  { label: 'Tentang', to: '/#about', x0: 260, y0: 262, rz0: 8, measuredW: 102, navLeft: -51, navTopOffset: 0, hit: false },
  { label: 'Hosting', to: '/pricing', x0: 40, y0: 222, rz0: 5, measuredW: 168, navLeft: 67, navTopOffset: 0, hit: false },
  {
    label: 'Portofolio',
    to: '/portfolio',
    x0: 500,
    y0: -140,
    rz0: 15,
    rzTarget: 40,
    navOrigin: '20px 50%',
    measuredW: 105,
    navLeft: 251,
    navTopOffset: 0,
    hit: false
  },
  { label: 'Magang', href: 'https://internship.icraftds.id/', external: true, x0: 180, y0: -90, rz0: -5, measuredW: 130, navLeft: 367, navTopOffset: 0, hit: false },
  { label: 'Klien', action: 'clients', x0: 560, y0: 20, rz0: -14, measuredW: 130, navLeft: 513, navTopOffset: 0, hit: false },
  { label: 'Kontak', action: 'contact', x0: 440, y0: 232, rz0: -8, measuredW: 136, navLeft: 659, navTopOffset: 0, hit: false }
])

if (props.dockedOnly) {
  const homeItem = menuItems.find(item => item.action === 'top')
  if (homeItem) homeItem.to = '/'
}

// Social items with exact original scattered positions -> Left Sidebar Dock
const socialItems = reactive<SocialItemConfig[]>([
  { id: 'ig', title: 'Instagram', href: 'https://www.instagram.com/icraft.ds/', x0: 120, y0: -120, rz0: 8, hit: false },
  { id: 'wa', title: 'WhatsApp', href: 'https://wa.me/6285174264123', x0: 260, y0: -180, rz0: -5, hit: false },
  { id: 'in', title: 'LinkedIn', href: 'https://www.linkedin.com/in/icraft-digital-service-3328b83b6', x0: 190, y0: -155, rz0: -12, hit: false }
])

watch(
  settings,
  (s) => {
    if (!s) return
    const internItem = menuItems.find(m => m.label === 'Magang')
    if (internItem && s.internshipUrl) internItem.href = s.internshipUrl

    const ig = socialItems.find(i => i.id === 'ig')
    if (ig && s.instagramUrl) ig.href = s.instagramUrl

    const wa = socialItems.find(i => i.id === 'wa')
    if (wa && s.whatsappNumber) wa.href = `https://wa.me/${s.whatsappNumber}`

    const li = socialItems.find(i => i.id === 'in')
    if (li && s.linkedinUrl) li.href = s.linkedinUrl
  },
  { immediate: true }
)

function computeNavPositions() {
  let buttonHeight = 0
  if (menuContainerRef.value) {
    const els = menuContainerRef.value.querySelectorAll<HTMLElement>('.menu-item')
    els.forEach((el, idx) => {
      const item = menuItems[idx]
      if (item && el.offsetWidth > 0) {
        item.measuredW = el.offsetWidth
        if (!item.rzTarget) {
          buttonHeight = Math.max(buttonHeight, Number.parseFloat(getComputedStyle(el).height))
        }
      }
    })
  }

  const isMobile = viewportW.value < 768
  if (buttonHeight) {
    dockHeight.value = dockTop.value + buttonHeight + (isMobile ? mobileSecondRowOffset : 0)
  }
  if (isMobile) {
    // On mobile: arrange into 2 neat centered rows so all 7 pills fit inside 360px-430px screens
    const gap = 6
    const row1 = menuItems.slice(0, 4)
    const row2 = menuItems.slice(4)

    const row1Widths = row1.map((m) => (m.measuredW))
    const totalW1 = row1Widths.reduce((a, b) => a + b, 0) + gap * (row1.length - 1)
    let cursor1 = 300 - totalW1 / 2
    row1.forEach((m, idx) => {
      m.navLeft = cursor1
      m.navTopOffset = 0
      cursor1 += (row1Widths[idx] ?? m.measuredW) + gap
    })

    const totalW2 = row2.reduce((a, m) => a + m.measuredW, 0) + gap * (row2.length - 1)
    let cursor2 = 300 - totalW2 / 2
    row2.forEach((m) => {
      m.navLeft = cursor2
      m.navTopOffset = mobileSecondRowOffset
      cursor2 += m.measuredW + gap
    })
    return
  }

  const gap = viewportW.value < 1024 ? 8 : 16
  // For Portfolio (tilted 40deg downward around the left at 20px), use its horizontal projection width so adjacent gap stays uniform
  const effectiveWidths = menuItems.map((m) =>
    m.rzTarget ? Math.round(20 + (m.measuredW - 20) * 0.78) : m.measuredW
  )
  const totalW =
    effectiveWidths.reduce((acc, w) => acc + w, 0) + gap * (menuItems.length - 1)

  // Center all 7 navbar items around x = 300 (center of 600px .isometric-container)
  let cursorX = 300 - totalW / 2
  menuItems.forEach((m, idx) => {
    m.navLeft = cursorX
    m.navTopOffset = 0
    cursorX += (effectiveWidths[idx] ?? m.measuredW) + gap
  })
}

function getMenuItemStyle(item: MenuItemConfig, _idx: number): Record<string, string> {
  const p = camP.value
  const isMobile = viewportW.value < 768
  const targetX = item.navLeft
  const targetY = 100 - viewportH.value / 2 + dockTop.value + item.navTopOffset
  // On mobile, pull initial scattered x0 closer to center (250) so buttons never touch or clip screen edges in 3D view
  const startX = isMobile ? 241 + (item.x0 - 250) * 0.7 : item.x0
  const x = startX + (targetX - startX) * p
  const y = item.y0 + (targetY - item.y0) * p
  // On mobile, use a gentler 22deg tilt on Portfolio so it doesn't collide with Row 2
  const targetRz = isMobile ? 0 : (item.rzTarget || 0)
  const rz = item.rz0 + (targetRz - item.rz0) * p
  // On mobile, boost button scale in 3D mode (1.32x) so text is crisp, then smoothly shrink to 1.0x in navbar mode
  const btnScale = isMobile ? (1 + 0.32 * (1 - p)).toFixed(3) : '1'

  const style: Record<string, string> = {
    '--tx': `${x.toFixed(2)}px`,
    '--ty': `${y.toFixed(2)}px`,
    '--rz': `${rz.toFixed(2)}deg`,
    '--btn-scale': btnScale
  }

  if (item.navOrigin && p > 0.1) {
    style.transformOrigin = isMobile ? '14px 50%' : item.navOrigin
  }

  return style
}

const menuItemStyles = computed(() => menuItems.map((item, idx) => getMenuItemStyle(item, idx)))

const isSocialExpanded = ref(false)
const socialDockSide = ref<'left' | 'right'>('left')
const socialDockYRatio = ref<number | null>(null)
const isDraggingSocial = ref(false)
const socialDragScreenX = ref(0)
const socialDragScreenY = ref(0)

let socialPointerActive = false
let socialPointerId = -1
let socialStartClientX = 0
let socialStartClientY = 0
let socialStartScreenX = 0
let socialStartScreenY = 0
let socialHasMoved = false
let suppressNextSocialClick = false

watch(
  () => props.scrollProgress,
  (p) => {
    if (p < 0.95 && isSocialExpanded.value) {
      isSocialExpanded.value = false
    }
  }
)

function toggleSocialMenu(e?: Event) {
  if (e) e.stopPropagation()
  if (suppressNextSocialClick) {
    suppressNextSocialClick = false
    return
  }
  isSocialExpanded.value = !isSocialExpanded.value
}

function handleGlobalClick(e: MouseEvent) {
  if (isSocialExpanded.value) {
    const target = e.target as HTMLElement
    if (!target.closest('.social-dock-group')) {
      isSocialExpanded.value = false
    }
  }
}

function getSocialAnchor() {
  const isMobile = viewportW.value < 768
  const btnSize = isMobile ? 34 : 44
  const edgeMargin = isMobile ? 12 : 24
  const minY = isMobile ? 68 : 80
  const maxY = Math.max(minY, viewportH.value - btnSize - (isMobile ? 20 : 28))

  let screenX: number
  let screenY: number

  if (isDraggingSocial.value) {
    screenX = socialDragScreenX.value
    screenY = socialDragScreenY.value
  } else {
    screenX = socialDockSide.value === 'left'
      ? edgeMargin
      : viewportW.value - btnSize - edgeMargin

    if (socialDockYRatio.value !== null) {
      screenY = Math.min(maxY, Math.max(minY, socialDockYRatio.value * viewportH.value))
    } else {
      const verticalShift = isMobile ? -30 : 0
      screenY = Math.min(maxY, Math.max(minY, viewportH.value / 2 + verticalShift - btnSize / 2))
    }
  }

  const anchorX = 300 - viewportW.value / 2 + screenX
  const anchorY = 100 - viewportH.value / 2 + screenY
  const isRightSide = (screenX + btnSize / 2) >= viewportW.value / 2

  return { anchorX, anchorY, screenX, screenY, btnSize, isMobile, isRightSide }
}

const isSocialRightSide = computed(() => getSocialAnchor().isRightSide)

function onSocialPointerDown(e: PointerEvent) {
  if (props.scrollProgress < 0.95) return
  if (e.pointerType === 'mouse' && e.button !== 0) return

  const { screenX, screenY } = getSocialAnchor()
  socialPointerActive = true
  socialPointerId = e.pointerId
  socialHasMoved = false
  socialStartClientX = e.clientX
  socialStartClientY = e.clientY
  socialStartScreenX = screenX
  socialStartScreenY = screenY

  const target = e.currentTarget as HTMLElement | null
  if (target?.setPointerCapture) {
    try {
      target.setPointerCapture(e.pointerId)
    } catch {
      // Ignore pointer capture errors
    }
  }
}

function onSocialPointerMove(e: PointerEvent) {
  if (!socialPointerActive || e.pointerId !== socialPointerId) return

  const dx = e.clientX - socialStartClientX
  const dy = e.clientY - socialStartClientY

  if (!socialHasMoved && Math.hypot(dx, dy) > 5) {
    socialHasMoved = true
    isDraggingSocial.value = true
  }

  if (socialHasMoved) {
    const isMobile = viewportW.value < 768
    const btnSize = isMobile ? 34 : 44
    const pad = 8
    socialDragScreenX.value = Math.min(
      viewportW.value - btnSize - pad,
      Math.max(pad, socialStartScreenX + dx)
    )
    socialDragScreenY.value = Math.min(
      viewportH.value - btnSize - pad,
      Math.max(pad, socialStartScreenY + dy)
    )
  }
}

function onSocialPointerUp(e: PointerEvent) {
  if (!socialPointerActive || e.pointerId !== socialPointerId) return
  socialPointerActive = false

  const target = e.currentTarget as HTMLElement | null
  if (target?.releasePointerCapture) {
    try {
      target.releasePointerCapture(e.pointerId)
    } catch {
      // Ignore release capture errors
    }
  }

  if (socialHasMoved) {
    suppressNextSocialClick = true
    setTimeout(() => {
      suppressNextSocialClick = false
    }, 350)

    const isMobile = viewportW.value < 768
    const btnSize = isMobile ? 34 : 44
    const minY = isMobile ? 68 : 80
    const maxY = Math.max(minY, viewportH.value - btnSize - (isMobile ? 20 : 28))

    const centerX = socialDragScreenX.value + btnSize / 2
    socialDockSide.value = centerX < viewportW.value / 2 ? 'left' : 'right'

    const clampedY = Math.min(maxY, Math.max(minY, socialDragScreenY.value))
    socialDockYRatio.value = viewportH.value > 0 ? clampedY / viewportH.value : 0.5
    isDraggingSocial.value = false
  }
}

function getMasterSocialTriggerStyle(): Record<string, string> {
  const p = props.scrollProgress
  const { anchorX, anchorY } = getSocialAnchor()

  if (p < 0.82) {
    return {
      '--tx': `${anchorX.toFixed(2)}px`,
      '--ty': `${anchorY.toFixed(2)}px`,
      opacity: '0',
      pointerEvents: 'none',
      transform: `translate3d(${anchorX.toFixed(2)}px, ${anchorY.toFixed(2)}px, 0px) scale(0.4)`
    }
  }

  const progress = Math.min(1, Math.max(0, (p - 0.82) / 0.13))
  const opacity = p >= 0.95 ? '1' : progress.toFixed(2)
  const scale = p >= 0.95 ? '1' : (0.5 + 0.5 * progress).toFixed(2)

  return {
    '--tx': `${anchorX.toFixed(2)}px`,
    '--ty': `${anchorY.toFixed(2)}px`,
    opacity,
    pointerEvents: p >= 0.95 ? 'auto' : 'none',
    transform: `translate3d(${anchorX.toFixed(2)}px, ${anchorY.toFixed(2)}px, 0px) scale(${scale})`
  }
}

function getSocialItemStyle(soc: SocialItemConfig, idx: number): Record<string, string> {
  const p = props.scrollProgress
  const { anchorX, anchorY, screenY, btnSize, isMobile } = getSocialAnchor()

  // In docked mode (p >= 0.95)
  if (p >= 0.95) {
    if (!isSocialExpanded.value) {
      // Merged inside the master trigger button: tucked in center
      return {
        '--tx': `${anchorX.toFixed(2)}px`,
        '--ty': `${anchorY.toFixed(2)}px`,
        '--rz': '0deg',
        '--btn-scale': '0.4',
        opacity: '0',
        pointerEvents: 'none',
        transition: isDraggingSocial.value
          ? 'none'
          : 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.25s ease'
      }
    } else {
      // Keep the three links clear of the screen edges when the dock is dragged.
      const step = isMobile ? 42 : 52
      const availableAbove = screenY - 16
      const availableBelow = viewportH.value - btnSize - screenY - 16
      const slots = availableAbove < step ? [1, 2, 3]
        : availableBelow < step ? [-3, -2, -1]
        : availableBelow < step * 2 ? [-2, -1, 1]
        : [-1, 1, 2]
      const expY = anchorY + (slots[idx] ?? 0) * step
      return {
        '--tx': `${anchorX.toFixed(2)}px`,
        '--ty': `${expY.toFixed(2)}px`,
        '--rz': '0deg',
        '--btn-scale': '1',
        opacity: '1',
        pointerEvents: 'auto',
        transition: isDraggingSocial.value
          ? 'none'
          : `transform 0.42s cubic-bezier(0.34, 1.56, 0.64, 1) ${idx * 0.04}s, opacity 0.25s ease`
      }
    }
  }

  // During scroll (p < 0.95): merge from 3D scattered coordinates (x0, y0) towards the anchor (anchorX, anchorY)
  const x = soc.x0 + (anchorX - soc.x0) * p
  const y = soc.y0 + (anchorY - soc.y0) * p
  const rz = soc.rz0 * (1 - p)
  const btnScale = isMobile ? (1 + 0.25 * (1 - p)).toFixed(3) : '1'
  // When approaching dock position (p between 0.90 and 0.95), crossfade into the master button
  const opacity = p > 0.90 ? `${((0.95 - p) / 0.05).toFixed(2)}` : '1'

  return {
    '--tx': `${x.toFixed(2)}px`,
    '--ty': `${y.toFixed(2)}px`,
    '--rz': `${rz.toFixed(2)}deg`,
    '--btn-scale': btnScale,
    opacity
  }
}

const masterSocialTriggerStyle = computed(() => getMasterSocialTriggerStyle())
const socialItemStyles = computed(() => socialItems.map((soc, idx) => getSocialItemStyle(soc, idx)))

function handleMenuClick(e: MouseEvent, item: MenuItemConfig) {
  if (item.external) return
  e.preventDefault()
  if (item.action === 'contact') emit('open-contact')
  else if (item.action === 'clients') emit('open-clients')
  else if (item.action === 'top') emit('scroll-to-top')
}

const scannerHRef = ref<HTMLElement | null>(null)
const scannerVRef = ref<HTMLElement | null>(null)
const menuContainerRef = ref<HTMLElement | null>(null)

const letters = ref<LetterMetric[]>([])
const wordWidth = ref(0)
const isWordHit = ref(false)
const logoHit = ref(false)

const logoLeft = computed(() => {
  const last = letters.value[letters.value.length - 1]
  return last ? last.left + last.width : 0
})

function getMaskStyles(left: number): Record<string, string> {
  if (left >= 140) return {}
  return {
    WebkitMaskImage: MASK_SVG,
    WebkitMaskPosition: `${-left}px calc(100% - 35px), 0 0`,
    WebkitMaskSize: '140px 50px, 100% 100%',
    WebkitMaskRepeat: 'no-repeat',
    WebkitMaskComposite: 'destination-out',
    maskComposite: 'exclude'
  }
}

function buildInnerSpanStyle(left: number, color: string): Record<string, string> {
  return {
    color,
    letterSpacing: '0.05em',
    display: 'inline-block',
    ...getMaskStyles(left)
  }
}

// Same depth shading as the blue extrusion, shifted to cyan for the full "i"
function toCyanShade(rgb: string): string {
  const [, g = 100, b = 230] = rgb.match(/\d+/g)?.map(Number) ?? []
  return `rgb(0,${Math.round(g + 95)},${Math.min(255, Math.round(b * 0.9 + 25))})`
}

// "i" extrusion sides: cyan on the dot (top 40%), original blue on the stem
function buildIDotInnerSpanStyle(left: number, layerColor: string): Record<string, string> {
  const cyanSide = toCyanShade(layerColor)
  return {
    background: `linear-gradient(to bottom, ${cyanSide} 0%, ${cyanSide} var(--i-dot-end, 40%), ${layerColor} var(--i-dot-end, 40%), ${layerColor} 100%)`,
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    letterSpacing: '0.05em',
    display: 'inline-block',
    ...getMaskStyles(left)
  }
}

function buildTopSpanStyle(char: string, left: number): Record<string, string> {
  const base: Record<string, string> =
    char === 'i'
      ? {
          background: 'linear-gradient(to bottom, #00f0ff 0%, #00f0ff 40%, #1472FF 40%, #1472FF 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }
      : { color: '#1472FF' }
  return {
    ...base,
    letterSpacing: '0.05em',
    display: 'inline-block',
    ...getMaskStyles(left)
  }
}

// Scanner & Pinch-Zoom state
let scanY = -0.1
let scanX = -0.1
let gridH = 0
let gridW = 0
let scannerRafId: number | null = null
let lastScanTime = 0
let sceneMounted = false
let dockRevealFrame: number | null = null
let motionPreference: MediaQueryList | undefined
const sceneInteractive = computed(() => !props.isSheetOpen && props.scrollProgress < 0.05)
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
  // Must match .grid-bg width: 400% and height: 400% (top: -150%, left: -150%) so center (0,0) aligns 100% with .isometric-container (300,100)
  gridH = window.innerHeight * 4
  gridW = window.innerWidth * 4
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

  // #text-container is centered at 300 - (totalW + 46) / 2 inside the 600px .isometric-container
  const containerLeft = 300 - (totalW + 46) / 2
  letters.value = measured.map((m) => ({
    ...m,
    hit: false,
    scanX: containerLeft + m.left - 300,
    innerStyles: extrusionLayers.map((layer) =>
      m.char === 'i' ? buildIDotInnerSpanStyle(m.left, layer.color) : buildInnerSpanStyle(m.left, layer.color)
    ),
    topStyle: buildTopSpanStyle(m.char, m.left)
  }))
  logoScanX = containerLeft + totalW - 300
}

function updateScanners(now: number) {
  if (!sceneInteractive.value || document.hidden || motionPreference?.matches) {
    scannerRafId = null
    return
  }

  const elapsed = lastScanTime ? now - lastScanTime : 1000 / 60
  if (viewportW.value < 768 && lastScanTime && elapsed < 30) {
    scannerRafId = requestAnimationFrame(updateScanners)
    return
  }
  lastScanTime = now
  const step = Math.min(50, elapsed) / (1000 / 60)
  scanY += 0.0012 * step
  if (scanY > 0.85) scanY = 0.15
  scanX += 0.0009 * step
  if (scanX > 0.85) scanX = 0.15

  if (scannerHRef.value && scannerVRef.value) {
    scannerHRef.value.style.transform = `translate3d(0, ${scanY * gridH}px, 0)`
    scannerVRef.value.style.transform = `translate3d(${scanX * gridW}px, 0, 0)`
  }

  const laserYLocal = scanY * gridH - gridH / 2
  const laserXLocal = scanX * gridW - gridW / 2
  const isMobile = viewportW.value < 768

  // Horizontal scanner lifts whole word right as it crosses the iCraft letters (-68px..+68px around y=100)
  const hitH = laserYLocal > -68 && laserYLocal < 68
  if (hitH !== isWordHit.value) {
    isWordHit.value = hitH
  }

  // Menu items collision (coplanar with .grid-bg around center (300, 100))
  const pad = 18
  for (let i = 0; i < menuItems.length; i++) {
    const m = menuItems[i]
    if (!m) continue
    const startX = isMobile ? 241 + (m.x0 - 250) * 0.7 : m.x0
    const wx = startX - 300
    const wy = m.y0 - 100
    const hitMenuH = laserYLocal > wy - pad && laserYLocal < wy + 44 + pad
    const hitMenuV = laserXLocal > wx - pad && laserXLocal < wx + m.measuredW + pad
    const hit = hitMenuH || hitMenuV
    if (hit !== m.hit) m.hit = hit
  }

  // Social items collision
  for (let i = 0; i < socialItems.length; i++) {
    const s = socialItems[i]
    if (!s) continue
    const wx = s.x0 - 300
    const wy = s.y0 - 100
    const hitSocH = laserYLocal > wy - pad && laserYLocal < wy + 44 + pad
    const hitSocV = laserXLocal > wx - pad && laserXLocal < wx + 44 + pad
    const hit = hitSocH || hitSocV
    if (hit !== s.hit) s.hit = hit
  }

  // Vertical scanner lifts individual letters right as it crosses each character
  const charPad = 18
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

  scannerRafId = requestAnimationFrame(updateScanners)
}

function syncScanners() {
  if (scannerRafId !== null) {
    cancelAnimationFrame(scannerRafId)
    scannerRafId = null
  }
  lastScanTime = 0
  if (sceneMounted && sceneInteractive.value && !document.hidden && !motionPreference?.matches) {
    scannerRafId = requestAnimationFrame(updateScanners)
  }
}

function syncZoomHandlers() {
  window.removeEventListener('wheel', handleWheelPinch)
  window.removeEventListener('touchstart', handleTouchStart)
  window.removeEventListener('touchmove', handleTouchMove)
  window.removeEventListener('touchend', handleTouchEnd)
  window.removeEventListener('touchcancel', handleTouchEnd)
  initialPinchDistance = null
  if (sceneMounted && sceneInteractive.value) {
    window.addEventListener('wheel', handleWheelPinch, { passive: false })
    window.addEventListener('touchstart', handleTouchStart, { passive: true })
    window.addEventListener('touchmove', handleTouchMove, { passive: false })
    window.addEventListener('touchend', handleTouchEnd, { passive: true })
    window.addEventListener('touchcancel', handleTouchEnd, { passive: true })
  }
}

watch(sceneInteractive, () => {
  if (!sceneMounted) return
  syncScanners()
  syncZoomHandlers()
})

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
  sceneMounted = true
  handleResize()
  window.addEventListener('resize', handleResize, { passive: true })
  window.addEventListener('click', handleGlobalClick)

  if (props.dockedOnly) {
    dockRevealFrame = requestAnimationFrame(() => {
      dockRevealFrame = requestAnimationFrame(() => {
        dockRevealFrame = null
        dockReady.value = true
      })
    })
    document.fonts?.load('700 16px Fredoka').then(() => {
      if (sceneMounted) computeNavPositions()
    }).catch(() => {})
  } else {
    motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    measureAndInit()
    document.fonts?.load('700 160px Fredoka').then(() => {
      if (sceneMounted) measureAndInit()
    }).catch(() => {})
    syncScanners()
    syncZoomHandlers()
    motionPreference.addEventListener('change', syncScanners)
    document.addEventListener('visibilitychange', syncScanners)
  }
})

onUnmounted(() => {
  sceneMounted = false
  window.removeEventListener('resize', handleResize)
  window.removeEventListener('click', handleGlobalClick)
  motionPreference?.removeEventListener('change', syncScanners)
  document.removeEventListener('visibilitychange', syncScanners)
  syncScanners()
  syncZoomHandlers()
  if (zoomRafId !== null) cancelAnimationFrame(zoomRafId)
  if (dockRevealFrame !== null) cancelAnimationFrame(dockRevealFrame)
})
</script>

<style scoped>
.dock-only { min-height: calc(var(--dock-height, 66px) + 3.5rem); }
.dock-measuring .nav-scene, .dock-measuring .home-nav-frost { visibility: hidden; }
.dock-measuring :is(.menu-item, .social-item, .social-master-trigger) { transition: none !important; }

.dock-only .menu-item.router-link-exact-active {
  color: #1154b4;
  background: linear-gradient(135deg, #fff, #eaf4ff);
}

@media (max-width: 767px) {
  .dock-only { min-height: calc(var(--dock-height, 76px) + 1rem); }
}

/* The backdrop samples the page directly, outside the isometric scene. */
.home-nav-frost {
  position: fixed;
  z-index: 28;
  inset: 0 0 auto;
  height: calc(var(--dock-height, 66px) + clamp(1.125rem, 3vh, 1.875rem));
  pointer-events: none;
  background-color: rgb(235 246 255 / 0.59);
  -webkit-backdrop-filter: blur(24px) saturate(115%);
  backdrop-filter: blur(24px) saturate(115%);
  --frost-fade: linear-gradient(
    to bottom,
    black 0%,
    black 26%,
    rgb(0 0 0 / 0.96) 36%,
    rgb(0 0 0 / 0.86) 46%,
    rgb(0 0 0 / 0.7) 56%,
    rgb(0 0 0 / 0.51) 66%,
    rgb(0 0 0 / 0.32) 76%,
    rgb(0 0 0 / 0.14) 86%,
    rgb(0 0 0 / 0.04) 94%,
    transparent 100%
  );
  -webkit-mask-image: var(--frost-fade);
  mask-image: var(--frost-fade);
}

@media (max-width: 767px) {
  .home-nav-frost {
    -webkit-backdrop-filter: blur(20px) saturate(115%);
    backdrop-filter: blur(20px) saturate(115%);
  }
}


.grid-stage {
  z-index: 0;
  will-change: opacity;
  contain: layout style;
}

.grid-zoom {
  position: absolute;
  inset: 0;
  transform-origin: center center;
  perspective: 2000px;
  will-change: transform;
}

.world-canvas {
  transform-origin: center center;
  z-index: 10;
  will-change: transform;
}

.grid-bg {
  position: absolute;
  top: -150%;
  left: -150%;
  width: 400%;
  height: 400%;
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

.world-canvas.is-flat-stage .scene {
  perspective: none;
}

.world-canvas.is-flat-stage .isometric-container,
.world-canvas.is-flat-stage #text-container,
.world-canvas.is-flat-stage .letter-container,
.world-canvas.is-flat-stage .text-layer {
  transform-style: flat !important;
}

/* Drop the scene transforms once the menu items reach their docked positions. */
.nav-scene.navbar-docked {
  perspective: none !important;
  transform: none !important;
  will-change: auto !important;
}

.nav-scene.navbar-docked .isometric-container {
  transform-style: flat !important;
  transform: none !important;
  will-change: auto !important;
}

.nav-scene.navbar-docked .scattered-menu {
  transform-style: flat !important;
}

.isometric-container {
  position: relative;
  transform-style: preserve-3d;
  width: 600px;
  height: 200px;
  flex-shrink: 0;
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
  transform: translateZ(0px);
  transition: transform 0.55s cubic-bezier(0.34, 1.56, 0.64, 1);
  will-change: transform;
}

#text-container.wave-hit {
  --wave-word: 45px;
  transform: translateZ(45px);
}

.letter-container {
  position: absolute;
  height: 100%;
  transform-style: preserve-3d;
  --wave-char: 0px;
  transform: translateZ(0px);
  transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.letter-container.wave-hit-char {
  --wave-char: 45px;
  transform: translateZ(45px);
}


.shadow-layer {
  transform: translateZ(calc(-2px - var(--wave-word) - var(--wave-char))) translateX(-15px) translateY(15px);
  opacity: calc(0.8 - (var(--wave-word) + var(--wave-char)) * 0.008);
  transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.4s;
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

/* Disable CSS transitions while actively scrolling between 3D and 2D so GPU translate3d updates at 120fps without transition lag */
.scattered-menu.scrolling-active .menu-item,
.scattered-menu.scrolling-active .social-item,
.scattered-menu.scrolling-active .social-master-trigger {
  transition: none !important;
}

.scattered-menu .menu-item {
  position: absolute;
  top: 0;
  left: 0;
  pointer-events: auto;
  text-decoration: none;
  color: #1e293b;
  font-size: 15px;
  font-weight: 600;
  padding: 10px 22px;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.86) 0%, rgba(230, 244, 255, 0.72) 100%);
  border: 1px solid rgba(255, 255, 255, 0.92);
  border-radius: 999px;
  box-shadow:
    0 8px 24px rgba(15, 40, 80, 0.08),
    inset 0 1px 1px rgba(255, 255, 255, 0.96);
  transform-style: preserve-3d;
  --tz: 2px;
  transform: translate3d(var(--tx, 0px), var(--ty, 0px), var(--tz, 2px)) rotateZ(var(--rz, 0deg)) rotateX(0deg) scale(var(--btn-scale, 1));
  transform-origin: bottom center;
  transition: transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.3s, border-color 0.3s, box-shadow 0.3s, color 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  will-change: transform;
  white-space: nowrap;
}

/* 3D thickness: stacked pill slabs behind the face, like the iCraft logo extrusion */
.scattered-menu .menu-item .mi-layer {
  position: absolute;
  inset: -1px;
  border-radius: 999px;
  background: #ffffff;
  pointer-events: none;
}
/* Keep label text / icons painted above the slab layers */
.scattered-menu .menu-item .mi-label,
.scattered-menu .social-item svg {
  position: relative;
  z-index: 2;
}
.scattered-menu .menu-item .mi-layer,
.scattered-menu .social-item .si-layer {
  z-index: 0;
}
.scattered-menu .menu-item .mi-layer-base {
  box-shadow: 0 10px 18px rgba(15, 40, 80, 0.15);
}
.scattered-menu .menu-item.navbar-mode .mi-layer {
  display: none;
}

.scattered-menu .menu-item.navbar-mode {
  transform-style: flat;
  transform: translate3d(var(--tx, 0px), var(--ty, 0px), 0px) rotateZ(var(--rz, 0deg)) scale(var(--btn-scale, 1));
}

.scattered-menu .menu-item.wave-hit {
  --tz: 45px;
  transform: translate3d(var(--tx, 0px), var(--ty, 0px), 45px) rotateZ(var(--rz, 0deg)) rotateX(0deg) scale(var(--btn-scale, 1));
  box-shadow: 0 20px 40px rgba(0, 240, 255, 0.35), inset 0 1px 2px rgba(255, 255, 255, 0.95);
  border-color: rgba(0, 240, 255, 0.85);
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(200, 240, 255, 0.85) 100%);
}

.scattered-menu .menu-item:hover {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(226, 242, 255, 0.85) 100%);
  color: #1472FF;
  border-color: rgba(0, 240, 255, 0.8);
  transform: translate3d(var(--tx, 0px), var(--ty, 0px), 2px) rotateZ(var(--rz, 0deg)) rotateX(-90deg) scale(var(--btn-scale, 1)) !important;
  box-shadow: 0 15px 30px rgba(0, 240, 255, 0.25), inset 0 1px 1px rgba(255, 255, 255, 0.95);
}

/* When docked in Top Navbar mode, hover lifts gently while preserving any custom tilt (e.g. Portfolio 40deg) and blurry glass */
.scattered-menu .menu-item.navbar-mode:hover {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(235, 246, 255, 0.85) 100%);
  border-color: rgba(255, 255, 255, 0.98);
  color: #1472FF;
  transform: translate3d(var(--tx, 0px), calc(var(--ty, 0px) - 2px), 0px) rotateZ(var(--rz, 0deg)) scale(1.04) !important;
  box-shadow:
    0 10px 28px rgba(20, 114, 255, 0.16),
    inset 0 1px 2px rgba(255, 255, 255, 0.95);
}

.scattered-menu .social-item {
  position: absolute;
  top: 0;
  left: 0;
  pointer-events: auto;
  text-decoration: none;
  font-size: 18px;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.86) 0%, rgba(230, 244, 255, 0.72) 100%);
  border: 1px solid rgba(255, 255, 255, 0.92);
  border-radius: 50%;
  transform-style: preserve-3d;
  --tz: 2px;
  transform: translate3d(var(--tx, 0px), var(--ty, 0px), var(--tz, 2px)) rotateZ(var(--rz, 0deg)) rotateX(0deg) scale(var(--btn-scale, 1));
  transform-origin: center center;
  transition: transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.3s, border-color 0.3s, box-shadow 0.3s;
  box-shadow:
    0 8px 22px rgba(15, 40, 80, 0.08),
    inset 0 1px 1px rgba(255, 255, 255, 0.96);
  will-change: transform;
}

/* 3D thickness: stacked white disc slabs behind the face */
.scattered-menu .social-item .si-layer {
  position: absolute;
  inset: -1px;
  border-radius: 50%;
  background: #ffffff;
  pointer-events: none;
}
.scattered-menu .social-item .si-layer-base {
  box-shadow: 0 8px 14px rgba(15, 40, 80, 0.15);
}
.scattered-menu .social-item.dock-mode .si-layer {
  display: none;
}

.scattered-menu .social-item.dock-mode {
  transform-style: flat;
  transform: translate3d(var(--tx, 0px), var(--ty, 0px), 0px) rotateZ(var(--rz, 0deg)) scale(var(--btn-scale, 1));
}

.scattered-menu .social-item:hover {
  transform: translate3d(var(--tx, 0px), var(--ty, 0px), 2px) rotateZ(var(--rz, 0deg)) rotateX(-90deg) scale(var(--btn-scale, 1)) !important;
  box-shadow: 0 12px 24px rgba(0, 240, 255, 0.25), inset 0 1px 1px rgba(255, 255, 255, 0.95);
  border-color: #00f0ff;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(226, 242, 255, 0.85) 100%);
}

.scattered-menu .social-item.dock-mode:hover {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(235, 246, 255, 0.85) 100%);
  transform: translate3d(calc(var(--tx, 0px) + 4px), var(--ty, 0px), 0px) scale(1.1) !important;
  box-shadow: 0 8px 20px rgba(20, 114, 255, 0.2);
}

.scattered-menu .social-item.dock-mode.is-right-dock:hover {
  transform: translate3d(calc(var(--tx, 0px) - 4px), var(--ty, 0px), 0px) scale(1.1) !important;
}

.scattered-menu .social-item.wave-hit {
  --tz: 45px;
  transform: translate3d(var(--tx, 0px), var(--ty, 0px), 45px) rotateZ(var(--rz, 0deg)) rotateX(0deg) scale(var(--btn-scale, 1));
  box-shadow: 0 20px 40px rgba(0, 240, 255, 0.35), inset 0 1px 2px rgba(255, 255, 255, 0.95);
  border-color: rgba(0, 240, 255, 0.85);
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(200, 240, 255, 0.85) 100%);
}

.social-dock-group {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  transform-style: preserve-3d;
}

.social-master-trigger {
  position: absolute;
  top: 0;
  left: 0;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.88) 0%, rgba(230, 244, 255, 0.76) 100%);
  border: 1px solid rgba(255, 255, 255, 0.94);
  box-shadow:
    0 8px 24px rgba(15, 40, 80, 0.1),
    inset 0 1px 1px rgba(255, 255, 255, 0.96);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: grab;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  z-index: 105;
  will-change: transform, opacity;
  transform-style: flat;
  transition: transform 0.42s cubic-bezier(0.22, 1, 0.36, 1), background 0.3s, border-color 0.3s, box-shadow 0.3s;
}

.social-master-trigger.is-dragging {
  cursor: grabbing !important;
  transition: background 0.2s, border-color 0.2s, box-shadow 0.2s !important;
  transform: translate3d(var(--tx, 0px), var(--ty, 0px), 0px) scale(1.08) !important;
  box-shadow:
    0 14px 32px rgba(20, 114, 255, 0.28),
    inset 0 1px 2px rgba(255, 255, 255, 0.95);
}

.social-master-trigger:hover {
  transform: translate3d(var(--tx, 0px), var(--ty, 0px), 0px) scale(1.1) !important;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.78) 0%, rgba(235, 246, 255, 0.52) 100%);
  border-color: rgba(20, 114, 255, 0.6);
  box-shadow:
    0 10px 28px rgba(20, 114, 255, 0.22),
    inset 0 1px 2px rgba(255, 255, 255, 0.95);
}

.social-master-trigger.is-expanded {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.88) 0%, rgba(240, 245, 250, 0.75) 100%);
  border-color: rgba(148, 163, 184, 0.6);
}

.social-master-trigger.is-expanded:hover {
  transform: translate3d(var(--tx, 0px), var(--ty, 0px), 0px) scale(1.1) rotate(90deg) !important;
}

.social-tooltip {
  position: absolute;
  left: 100%;
  top: 50%;
  transform: translateY(-50%) translateX(6px);
  background: rgba(15, 23, 42, 0.88);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  color: #fff;
  font-size: 11px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 999px;
  white-space: nowrap;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.2s ease, transform 0.2s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  z-index: 120;
}

.is-right-dock .social-tooltip {
  left: auto;
  right: 100%;
  transform: translateY(-50%) translateX(-6px);
}

.social-master-trigger:hover .social-tooltip,
.social-item:hover .social-tooltip {
  opacity: 1;
  transform: translateY(-50%) translateX(12px);
}

.social-master-trigger.is-right-dock:hover .social-tooltip,
.social-item.is-right-dock:hover .social-tooltip {
  opacity: 1;
  transform: translateY(-50%) translateX(-12px);
}

.social-master-trigger.is-dragging .social-tooltip {
  opacity: 0 !important;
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

@media (max-width: 767px) {
  .scattered-menu .menu-item {
    font-size: 11px;
    padding: 6px 12px;
    border-radius: 999px;
  }

  .social-master-trigger {
    width: 34px;
    height: 34px;
  }

  .social-master-trigger svg {
    width: 16px;
    height: 16px;
  }

  .social-tooltip {
    display: none;
  }

  .scattered-menu .social-item {
    width: 34px;
    height: 34px;
    font-size: 14px;
  }

  .scattered-menu .social-item svg {
    width: 15px;
    height: 15px;
  }
}
</style>
