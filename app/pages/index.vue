<template>
  <div class="home-page relative w-full min-h-screen overflow-x-hidden bg-[#f4f4f6]">
    <h1 class="sr-only">iCraft Digital Service: studio web 3D, aplikasi enterprise &amp; cloud di Bandung</h1>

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

usePageSeo({
  title: 'iCraft | Digital Crafters & Interactive Studio',
  description:
    'iCraft Digital Service (PT Nirmala Kreasi Bersama), studio teknologi kreatif di Bandung: pengembangan web 3D interaktif, aplikasi enterprise, dan hosting deployment cloud untuk bisnis dan tugas akhir.'
})

// Organization structured data (company only; no team/member data)
const { settings: seoSettings } = useCms()
const siteUrl = String(useRuntimeConfig().public.siteUrl || '').replace(/\/+$/, '')
useHead({
  script: [
    {
      type: 'application/ld+json',
      key: 'ld-organization',
      innerHTML: computed(() =>
        JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'PT Nirmala Kreasi Bersama',
          alternateName: seoSettings.value?.companyName || 'iCraft Digital Service',
          url: siteUrl,
          logo: `${siteUrl}/favicon.png`,
          email: seoSettings.value?.email,
          telephone: seoSettings.value?.whatsappNumber ? `+${seoSettings.value.whatsappNumber}` : undefined,
          address: {
            '@type': 'PostalAddress',
            streetAddress: seoSettings.value?.address,
            addressLocality: 'Bandung',
            addressRegion: 'Jawa Barat',
            addressCountry: 'ID'
          },
          sameAs: [
            seoSettings.value?.instagramUrl,
            seoSettings.value?.linkedinUrl,
            seoSettings.value?.githubUrl,
            seoSettings.value?.tiktokUrl
          ].filter(Boolean)
        })
      )
    }
  ]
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

// Raw scroll targets; the published refs chase them with inertia so the 3D -> navbar morph glides
const target = { scroll: 0, expand: 0, hero: 0 }

function updateScrollProgress() {
  if (typeof window === 'undefined') return
  const vh = Math.max(window.innerHeight, 600)
  const sy = window.scrollY

  // Phase 1 (0 -> 0.60vh): Isometric POV -> Front POV, Scattered Buttons -> Top Navbar & Left Social Dock
  const phase1Dist = vh * 0.6
  target.scroll = Math.min(1, Math.max(0, sy / phase1Dist))

  // Phase 2 (0.60vh -> 1.15vh): iCraft scales up behind the 3D Crystal
  const phase2Start = vh * 0.6
  const phase2End = vh * 1.15
  target.expand = Math.min(1, Math.max(0, (sy - phase2Start) / (phase2End - phase2Start)))

  // Phase 3 (> 1.15vh): lock the enlarged iCraft text to the Hero stage
  target.hero = Math.min(vh + 100, Math.max(0, sy - phase2End))

  if (rafId === null) rafId = requestAnimationFrame(smoothStep)
}

let lastFrameTs = 0

function smoothStep(ts: number = performance.now()) {
  // Frame-rate independent inertia (~60fps equivalent k=0.12) so 60/120/144Hz screens glide the same
  const dt = lastFrameTs ? Math.min(64, ts - lastFrameTs) : 16.67
  lastFrameTs = ts
  const k = 1 - Math.pow(1 - 0.12, dt / 16.67)
  const ease = (cur: number, to: number, eps: number) => {
    const d = to - cur
    return Math.abs(d) < eps ? to : cur + d * k
  }
  scrollProgress.value = ease(scrollProgress.value, target.scroll, 0.0008)
  expandProgress.value = ease(expandProgress.value, target.expand, 0.0008)
  heroScrollOffset.value = ease(heroScrollOffset.value, target.hero, 0.4)

  const settled =
    scrollProgress.value === target.scroll &&
    expandProgress.value === target.expand &&
    heroScrollOffset.value === target.hero
  if (settled) lastFrameTs = 0
  rafId = settled ? null : requestAnimationFrame(smoothStep)
}

function onWindowScroll() {
  updateScrollProgress()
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
