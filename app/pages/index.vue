<template>
  <div class="home-page relative w-full min-h-screen overflow-x-hidden bg-[#f4f4f6]">
    <!-- Fixed 3D Isometric World, Expanding iCraft Backdrop, Morphing Top Navbar & Left Social Dock -->
    <HomeIsometricScene
      v-model:zoom-scale="zoomScale"
      :is-sheet-open="isAnySheetOpen"
      :scroll-progress="scrollProgress"
      :expand-progress="expandProgress"
      :hero-scroll-offset="heroScrollOffset"
      @open-contact="handleOpenContact"
      @open-clients="handleOpenClients"
      @zoom-activity="showZoomIndicator"
      @scroll-to-top="scrollToTop"
      @scroll-to-about="scrollToAbout"
    />

    <!-- Corner HUD Cards & Pinch Zoom Indicators (fade out on scroll) -->
    <HomeCornerHud
      :zoom-scale="zoomScale"
      :zoom-visible="zoomIndicatorVisible"
      :scroll-progress="scrollProgress"
    />

    <!-- Scroll Runway:
         - First ~65vh: 3D POV flattens to front & buttons dock into Top Navbar / Left Social Dock
         - Next ~45vh: iCraft text scales up into the giant Hero backdrop as the 3D Crystal rises in front of it -->
    <div class="h-[95vh] w-full pointer-events-none select-none" aria-hidden="true"></div>

    <!-- Emerging Page Section with Transparent-to-Ice-Blue Gradient (z-2) & 3D Crystal + Glass Cards (z-20) -->
    <HomeAboutSection
      @open-contact="handleOpenContact"
    />

    <!-- Bottom Action Capsule -->
    <HomeBottomCapsule
      ref="capsuleRef"
      :offset-y="capsuleOffsetY"
    />

    <!-- Contact Us Bottom Sheet -->
    <HomeContactSheet
      ref="contactSheetRef"
      :open="isContactOpen"
      @close="handleCloseContact"
    />

    <!-- Our Clients Bottom Sheet -->
    <HomeClientsSheet
      ref="clientsSheetRef"
      :open="isClientsOpen"
      @close="handleCloseClients"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, nextTick, onMounted, onUnmounted } from 'vue'

useHead({
  title: 'iCraft | Digital Crafters & Interactive Studio'
})

const zoomScale = ref(1.0)
const zoomIndicatorVisible = ref(false)
const scrollProgress = ref(0)
const expandProgress = ref(0)
const heroScrollOffset = ref(0)

let zoomFadeTimer: ReturnType<typeof setTimeout> | null = null
let rafId: number | null = null

const isContactOpen = ref(false)
const isClientsOpen = ref(false)
const capsuleOffsetY = ref(0)

const isAnySheetOpen = computed(() => isContactOpen.value || isClientsOpen.value)

const contactSheetRef = ref<{
  containerRef: HTMLElement | null
  input1Ref: HTMLElement | null
  input2Ref: HTMLElement | null
} | null>(null)

const clientsSheetRef = ref<{
  sheetRef: HTMLElement | null
} | null>(null)

const capsuleRef = ref<{
  triggerCoffeeAnimation: (el1: HTMLElement | null, el2: HTMLElement | null) => void
  resetCoffeeAnimation: () => void
} | null>(null)

function updateScrollProgress() {
  if (typeof window === 'undefined') return
  const vh = Math.max(window.innerHeight, 600)
  const sy = window.scrollY

  // Phase 1 (0 -> 0.60vh): Isometric POV -> Front POV, Scattered Buttons -> Top Navbar & Left Social Dock
  // Separated cleanly from Phase 2 so 3D extrusion layers never scale while rotating
  const phase1Dist = vh * 0.6
  scrollProgress.value = Math.min(1, Math.max(0, sy / phase1Dist))

  // Phase 2 (0.60vh -> 1.15vh): Once camera is 100% flat & 3D extrusion layers are off, iCraft scales up behind the 3D Crystal
  const phase2Start = vh * 0.6
  const phase2End = vh * 1.15
  expandProgress.value = Math.min(1, Math.max(0, (sy - phase2Start) / (phase2End - phase2Start)))

  // Phase 3 (> 1.15vh): Lock the enlarged iCraft text to the Hero stage so it scrolls up naturally with the 3D Crystal
  // Clamp at vh + 100 so scrolling further down the page triggers zero reactive updates
  heroScrollOffset.value = Math.min(vh + 100, Math.max(0, sy - phase2End))

  rafId = null
}

function onWindowScroll() {
  if (rafId === null) {
    rafId = requestAnimationFrame(updateScrollProgress)
  }
}

function scrollToTop() {
  if (typeof window === 'undefined') return
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function scrollToAbout() {
  if (typeof window === 'undefined') return
  const vh = Math.max(window.innerHeight, 600)
  // Scroll directly to the point where iCraft is fully expanded behind the 3D Crystal
  window.scrollTo({ top: Math.round(vh * 1.15), behavior: 'smooth' })
}

function showZoomIndicator() {
  zoomIndicatorVisible.value = true
  if (zoomFadeTimer) clearTimeout(zoomFadeTimer)
  zoomFadeTimer = setTimeout(() => {
    zoomIndicatorVisible.value = false
  }, 1800)
}

async function handleOpenContact() {
  isContactOpen.value = true
  await nextTick()
  const sheetEl = contactSheetRef.value?.containerRef
  if (sheetEl) {
    capsuleOffsetY.value = -(sheetEl.offsetHeight + 20)
  }
  capsuleRef.value?.triggerCoffeeAnimation(
    contactSheetRef.value?.input1Ref ?? null,
    contactSheetRef.value?.input2Ref ?? null
  )
}

function handleCloseContact() {
  isContactOpen.value = false
  capsuleOffsetY.value = 0
  capsuleRef.value?.resetCoffeeAnimation()
}

function handleOpenClients() {
  isClientsOpen.value = true
  setTimeout(() => {
    const sheetEl = clientsSheetRef.value?.sheetRef
    if (sheetEl) {
      capsuleOffsetY.value = -(sheetEl.offsetHeight + 20)
    }
  }, 50)
}

function handleCloseClients() {
  isClientsOpen.value = false
  capsuleOffsetY.value = 0
}

onMounted(() => {
  updateScrollProgress()
  window.addEventListener('scroll', onWindowScroll, { passive: true })
  window.addEventListener('resize', updateScrollProgress, { passive: true })

  if (window.location.hash === '#about') {
    setTimeout(() => {
      scrollToAbout()
    }, 150)
  }
})

onUnmounted(() => {
  if (zoomFadeTimer) clearTimeout(zoomFadeTimer)
  if (rafId !== null) cancelAnimationFrame(rafId)
  window.removeEventListener('scroll', onWindowScroll)
  window.removeEventListener('resize', updateScrollProgress)
})
</script>
