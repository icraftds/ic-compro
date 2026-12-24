<template>
  <main class="home-page relative w-full min-h-screen overflow-x-clip bg-[#f4f4f6] font-['Fredoka',sans-serif]">
    <h1 class="sr-only">iCraft Digital Service — Jasa Website &amp; Hosting</h1>

    <!-- Fixed 3D Isometric World, Expanding iCraft Backdrop, Morphing Top Navbar & Left Social Dock -->
    <HomeIsometricScene
      v-model:zoom-scale="zoomScale"
      :class="{ 'scene-pending': !sceneReady, 'scene-restoring': sceneRestoring }"
      :inert="!sceneReady"
      :is-sheet-open="isAnySheetOpen"
      :show-word="sceneReady && !hideRestoredWord"
      :scroll-progress="scrollProgress"
      :expand-progress="expandProgress"
      :hero-scroll-offset="heroScrollOffset"
      @open-contact="handleOpenContact"
      @open-clients="handleOpenClients"
      @zoom-activity="showZoomIndicator"
      @scroll-to-top="scrollToTop"
    />

    <!-- Corner HUD Cards & Pinch Zoom Indicators (fade out on scroll) -->
    <HomeCornerHud
      :class="{ 'scene-pending': !sceneReady }"
      :zoom-scale="zoomScale"
      :zoom-visible="zoomIndicatorVisible"
      :scroll-progress="scrollProgress"
    />

    <!-- Scroll Runway:
         - First ~65vh: 3D POV flattens to front & buttons dock into Top Navbar / Left Social Dock
         - Next ~45vh: iCraft text scales up into the giant Hero backdrop as the 3D Crystal rises in front of it -->
    <div class="h-[85svh] md:h-[95svh] w-full pointer-events-none select-none" aria-hidden="true"></div>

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
    <LazyHomeContactSheet
      v-if="hasOpenedContact"
      ref="contactSheetRef"
      :open="isContactOpen"
      @close="handleCloseContact"
    />

    <!-- Our Clients Bottom Sheet -->
    <LazyHomeClientsSheet
      v-if="hasOpenedClients"
      ref="clientsSheetRef"
      :open="isClientsOpen"
      @close="handleCloseClients"
    />
  </main>
</template>

<script setup lang="ts">
import { ref, computed, nextTick, onMounted, onUnmounted } from 'vue'

usePageSeo({
  title: 'Jasa Pembuatan Website & Hosting — iCraft Digital Service',
  description: 'Jasa pembuatan website, aplikasi, dan sistem digital, serta layanan hosting, iklan digital, dan Mobile Device Management (MDM).'
})

const { settings } = useCms()
const siteUrl = String(useRuntimeConfig().public.siteUrl).replace(/\/+$/, '')
useHead({
  script: [{
    type: 'application/ld+json',
    key: 'ld-organization',
    innerHTML: computed(() => JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: settings.value.legalName,
      alternateName: settings.value.companyName,
      url: siteUrl,
      logo: `${siteUrl}/favicon.png`,
      email: settings.value.email,
      telephone: settings.value.phoneDisplay || settings.value.whatsappDisplay,
      address: settings.value.address,
      sameAs: [settings.value.instagramUrl, settings.value.linkedinUrl, settings.value.githubUrl, settings.value.tiktokUrl].filter(Boolean)
    }).replace(/</g, '\\u003c'))
  }]
})

const zoomScale = ref(1.0)
const zoomIndicatorVisible = ref(false)
const scrollProgress = ref(0)
const expandProgress = ref(0)
const heroScrollOffset = ref(0)
const sceneReady = ref(false)
const sceneRestoring = ref(true)
const hideRestoredWord = ref(false)

let zoomFadeTimer: ReturnType<typeof setTimeout> | null = null
let rafId: number | null = null
let restoreFrame: number | null = null
let viewportHeight = 600
let motionPreference: MediaQueryList | undefined

const isContactOpen = ref(false)
const isClientsOpen = ref(false)
const hasOpenedContact = ref(false)
const hasOpenedClients = ref(false)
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

function updateScrollTarget() {
  const vh = viewportHeight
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
}

function snapToScrollPosition() {
  if (rafId !== null) cancelAnimationFrame(rafId)
  rafId = null
  lastFrameTs = 0
  updateScrollTarget()
  scrollProgress.value = target.scroll
  expandProgress.value = target.expand
  heroScrollOffset.value = target.hero
}

function updateScrollProgress() {
  if (!sceneReady.value || motionPreference?.matches) {
    snapToScrollPosition()
    return
  }

  updateScrollTarget()
  if (rafId === null && (scrollProgress.value !== target.scroll || expandProgress.value !== target.expand || heroScrollOffset.value !== target.hero)) {
    rafId = requestAnimationFrame(smoothStep)
  }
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

function handleResize() {
  viewportHeight = Math.max(window.innerHeight, 600)
  updateScrollProgress()
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: motionPreference?.matches ? 'instant' : 'smooth' })
}

function showZoomIndicator() {
  zoomIndicatorVisible.value = true
  if (zoomFadeTimer) clearTimeout(zoomFadeTimer)
  zoomFadeTimer = setTimeout(() => {
    zoomIndicatorVisible.value = false
  }, 1800)
}

async function positionCapsule() {
  await nextTick()
  const contact = contactSheetRef.value
  const activeSheet = isContactOpen.value ? contact?.containerRef : isClientsOpen.value ? clientsSheetRef.value?.sheetRef : null
  if (!activeSheet) return
  capsuleOffsetY.value = -(activeSheet.offsetHeight + 20)
  if (isContactOpen.value && !motionPreference?.matches) {
    capsuleRef.value?.triggerCoffeeAnimation(contact?.input1Ref ?? null, contact?.input2Ref ?? null)
  }
}

function handleOpenContact() {
  if (isAnySheetOpen.value) return
  hasOpenedContact.value = true
  isContactOpen.value = true
  positionCapsule()
}

function handleCloseContact() {
  isContactOpen.value = false
  capsuleOffsetY.value = 0
  capsuleRef.value?.resetCoffeeAnimation()
}

function handleOpenClients() {
  if (isAnySheetOpen.value) return
  hasOpenedClients.value = true
  isClientsOpen.value = true
  positionCapsule()
}

watch([contactSheetRef, clientsSheetRef], positionCapsule)

function handleCloseClients() {
  isClientsOpen.value = false
  capsuleOffsetY.value = 0
}

function handleEscape(event: KeyboardEvent) {
  if (event.key !== 'Escape') return
  if (isContactOpen.value) handleCloseContact()
  if (isClientsOpen.value) handleCloseClients()
}

// Restore the camera for this history entry before showing the fixed scene.
function saveHomeScroll() {
  if (window.location.pathname !== '/') return
  window.history.replaceState({ ...window.history.state, icraftHomeScroll: window.scrollY }, '')
}

function revealRestoredScene() {
  if (restoreFrame !== null) cancelAnimationFrame(restoreFrame)
  sceneRestoring.value = true
  sceneReady.value = false
  snapToScrollPosition()
  restoreFrame = requestAnimationFrame(() => {
    snapToScrollPosition()
    restoreFrame = requestAnimationFrame(() => {
      snapToScrollPosition()
      // A restored view below the intro doesn't replay the flat logo reveal.
      hideRestoredWord.value = scrollProgress.value >= 0.2
      sceneReady.value = true
      restoreFrame = requestAnimationFrame(() => {
        restoreFrame = null
        sceneRestoring.value = false
      })
    })
  })
}

function restoreCachedScene(event: PageTransitionEvent) {
  if (event.persisted) revealRestoredScene()
}

const route = useRoute()
watch(() => route.hash, hash => {
  if (hash === '#kontak') handleOpenContact()
})

watch(scrollProgress, progress => {
  if (sceneReady.value && progress < 0.2) hideRestoredWord.value = false
})

onMounted(() => {
  motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
  viewportHeight = Math.max(window.innerHeight, 600)
  const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
  const savedScroll = window.history.state?.icraftHomeScroll
  if (navigation?.type === 'reload' && window.scrollY === 0 && typeof savedScroll === 'number' && savedScroll > 0) {
    window.scrollTo({ top: savedScroll, behavior: 'instant' })
  } else if (window.location.hash === '#about' && window.scrollY === 0) {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'instant' })
  }
  if (window.location.hash === '#kontak') handleOpenContact()
  revealRestoredScene()
  window.addEventListener('scroll', updateScrollProgress, { passive: true })
  window.addEventListener('resize', handleResize, { passive: true })
  window.addEventListener('keydown', handleEscape)
  window.addEventListener('pagehide', saveHomeScroll)
  window.addEventListener('pageshow', restoreCachedScene)
})

onUnmounted(() => {
  if (zoomFadeTimer) clearTimeout(zoomFadeTimer)
  if (rafId !== null) cancelAnimationFrame(rafId)
  if (restoreFrame !== null) cancelAnimationFrame(restoreFrame)
  window.removeEventListener('scroll', updateScrollProgress)
  window.removeEventListener('resize', handleResize)
  window.removeEventListener('keydown', handleEscape)
  window.removeEventListener('pagehide', saveHomeScroll)
  window.removeEventListener('pageshow', restoreCachedScene)
})
</script>

<style scoped>
.scene-pending { visibility: hidden; }
.scene-restoring :deep(.menu-item),
.scene-restoring :deep(.social-item),
.scene-restoring :deep(.social-master-trigger) { transition: none !important; }
</style>
