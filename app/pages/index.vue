<template>
  <div class="home-page relative w-screen h-screen overflow-hidden bg-[#f4f4f6]">
    <!-- 3D Isometric World & Scattered Navigation -->
    <HomeIsometricScene
      v-model:zoom-scale="zoomScale"
      :is-sheet-open="isAnySheetOpen"
      @open-contact="handleOpenContact"
      @open-clients="handleOpenClients"
      @zoom-activity="showZoomIndicator"
    />

    <!-- Corner HUD Cards & Zoom Indicators -->
    <HomeCornerHud
      :zoom-scale="zoomScale"
      :zoom-visible="zoomIndicatorVisible"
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
import { ref, computed, nextTick, onUnmounted } from 'vue'

useHead({
  title: 'iCraft 3D Isometric'
})

const zoomScale = ref(1.0)
const zoomIndicatorVisible = ref(false)
let zoomFadeTimer: ReturnType<typeof setTimeout> | null = null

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

onUnmounted(() => {
  if (zoomFadeTimer) clearTimeout(zoomFadeTimer)
})
</script>

