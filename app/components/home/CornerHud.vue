<template>
  <div>
    <!-- Top Zoom Indicator Pill (shows on pinch zoom) -->
    <div id="zoom-indicator" :class="{ visible: zoomVisible }">
      <span id="zoom-icon">⊕</span>
      <span id="zoom-value">{{ zoomDisplay }}</span>
    </div>

    <!-- ═══════ TOP-LEFT: Brand Hero ═══════ -->
    <div
      class="corner-card top-4 left-4 md:top-9 md:left-10 max-w-[240px] md:max-w-[320px] scale-90 md:scale-100 origin-top-left"
      :style="topCardStyle"
    >
      <div class="flex items-center gap-2.5 mb-3.5">
        <div
          class="w-9 h-9 rounded-[10px] flex items-center justify-center"
          style="background: linear-gradient(135deg, #1472FF, #00f0ff);"
        >
          <span class="text-white font-bold text-base font-['Fredoka',sans-serif]">iC</span>
        </div>
        <div>
          <div class="text-[11px] text-[#1472FF] font-bold tracking-[2px] uppercase">
            Software House
          </div>
          <div class="text-[10px] text-[#94a3b8] font-['JetBrains_Mono',monospace]">
            Bandung, Indonesia
          </div>
        </div>
      </div>
      <div class="text-xl md:text-[26px] font-['Fredoka',sans-serif] text-[#0f172a] leading-[1.25] mb-3.5">
        Crafting Digital<br>Experiences.
      </div>
      <div class="tech-badges">
        <span class="tech-badge" style="background: rgba(20,114,255,0.1); color: #1472FF;">React</span>
        <span class="tech-badge" style="background: rgba(0,240,255,0.1); color: #0891b2;">Next.js</span>
        <span class="tech-badge" style="background: rgba(34,197,94,0.1); color: #16a34a;">Node.js</span>
        <span class="tech-badge" style="background: rgba(139,92,246,0.1); color: #7c3aed;">Flutter</span>
        <span class="tech-badge" style="background: rgba(249,115,22,0.1); color: #ea580c;">Laravel</span>
      </div>
    </div>

    <!-- ═══════ TOP-RIGHT: Live Status ═══════ -->
    <div
      class="corner-card top-4 right-4 md:top-9 md:right-10 text-right scale-90 md:scale-100 origin-top-right"
      :style="topCardStyle"
    >
      <div class="flex items-center justify-end gap-2 mb-3">
        <span class="pulse-dot"></span>
        <span class="font-['JetBrains_Mono',monospace] text-[10px] md:text-[11px] text-[#22c55e] font-medium">
          ALL SYSTEMS OPERATIONAL
        </span>
      </div>
      <div
        class="font-['JetBrains_Mono',monospace] text-xl md:text-[28px] font-medium text-[#0f172a] tracking-[2px] leading-none"
      >
        {{ currentTime }}
      </div>
      <div class="font-['JetBrains_Mono',monospace] text-[10px] text-[#94a3b8] mt-1 tracking-[1px]">
        WIB (UTC+7)
      </div>
      <div class="stat-row justify-end">
        <div class="stat-box">
          <div class="stat-value" style="color: #1472FF;">
            99.9<span class="text-xs">%</span>
          </div>
          <div class="stat-label">Uptime</div>
        </div>
        <div class="stat-box">
          <div class="stat-value" style="color: #22c55e;">
            42<span class="text-xs">ms</span>
          </div>
          <div class="stat-label">Latency</div>
        </div>
      </div>
    </div>

    <!-- ═══════ BOTTOM-RIGHT: Brand + Stats ═══════ -->
    <div
      class="corner-card hidden sm:block bottom-9 right-10 text-right"
      :style="bottomCardStyle"
    >
      <div class="text-[28px] font-bold text-[#0f172a] font-['Fredoka',sans-serif] leading-none">
        iCraft<span class="text-[#1472FF]">.id</span>
      </div>
      <div class="text-[#64748b] text-[11px] font-medium mt-1 tracking-[0.5px]">
        Development Collective — Est. 2020
      </div>

      <div class="stat-row justify-end mt-3.5">
        <div class="stat-box">
          <div class="stat-value" style="color: #1472FF;">
            50<span class="text-[#64748b]">+</span>
          </div>
          <div class="stat-label">Projects</div>
        </div>
        <div class="stat-box">
          <div class="stat-value" style="color: #1472FF;">
            20<span class="text-[#64748b]">+</span>
          </div>
          <div class="stat-label">Clients</div>
        </div>
      </div>
    </div>

    <!-- Bottom Zoom Controls -->
    <div class="zoom-controls" :style="bottomZoomStyle">
      <span class="text-[#64748b] text-sm">⊕</span>
      <span class="font-['JetBrains_Mono',monospace] text-xs font-medium text-[#0f172a]">{{ zoomDisplay }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = defineProps<{
  zoomScale: number
  zoomVisible: boolean
  scrollProgress: number
}>()

const zoomDisplay = computed(() => `${props.zoomScale.toFixed(1)}×`)

const hudOpacity = computed(() => {
  // Fade out completely by 65% of the 3D transition scroll
  return Math.max(0, 1 - props.scrollProgress * 1.55)
})

const topCardStyle = computed(() => ({
  opacity: hudOpacity.value,
  transform: `translate3d(0, ${-props.scrollProgress * 40}px, 0)`,
  pointerEvents: (hudOpacity.value < 0.1 ? 'none' : 'auto') as 'none' | 'auto'
}))

const bottomCardStyle = computed(() => ({
  opacity: hudOpacity.value,
  transform: `translate3d(0, ${props.scrollProgress * 40}px, 0)`,
  pointerEvents: (hudOpacity.value < 0.1 ? 'none' : 'auto') as 'none' | 'auto'
}))

const bottomZoomStyle = computed(() => ({
  opacity: hudOpacity.value,
  transform: `translate3d(-50%, ${props.scrollProgress * 40}px, 0)`,
  pointerEvents: (hudOpacity.value < 0.1 ? 'none' : 'auto') as 'none' | 'auto'
}))

const currentTime = ref('00:00:00')
let clockInterval: ReturnType<typeof setInterval> | null = null

function updateClock() {
  const now = new Date()
  const h = String(now.getHours()).padStart(2, '0')
  const m = String(now.getMinutes()).padStart(2, '0')
  const s = String(now.getSeconds()).padStart(2, '0')
  currentTime.value = `${h}:${m}:${s}`
}

onMounted(() => {
  updateClock()
  clockInterval = setInterval(updateClock, 1000)
})

onUnmounted(() => {
  if (clockInterval) clearInterval(clockInterval)
})
</script>

<style scoped>
.corner-card {
  position: fixed;
  z-index: 15;
  font-family: 'Fredoka', sans-serif;
  will-change: transform, opacity;
}

.stat-row {
  display: flex;
  gap: 20px;
  margin-top: 16px;
}

.stat-box {
  text-align: center;
}

.stat-value {
  font-size: 22px;
  font-weight: 700;
  color: #0f172a;
  font-family: 'Fredoka', sans-serif;
  line-height: 1;
}

.stat-label {
  font-size: 10px;
  color: #94a3b8;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-top: 4px;
  font-weight: 600;
}

.tech-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 12px;
}

.tech-badge {
  font-size: 10px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 20px;
  letter-spacing: 0.5px;
  font-family: 'JetBrains Mono', monospace;
}

.pulse-dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #22c55e;
  margin-right: 2px;
  animation: pulse-glow 2s ease-in-out infinite;
  vertical-align: middle;
}

@keyframes pulse-glow {
  0%,
  100% {
    box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.5);
  }
  50% {
    box-shadow: 0 0 0 6px rgba(34, 197, 94, 0);
  }
}

#zoom-indicator {
  position: fixed;
  top: 28px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 100;
  display: flex;
  align-items: center;
  gap: 7px;
  background: rgba(255, 255, 255, 0.75);
  border: 1px solid rgba(255, 255, 255, 0.95);
  border-radius: 999px;
  padding: 7px 18px 7px 14px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  font-family: 'JetBrains Mono', monospace;
  font-size: 13px;
  font-weight: 500;
  color: #0f172a;
  letter-spacing: 0.5px;
  opacity: 0;
  transition: opacity 0.3s ease;
  pointer-events: none;
  user-select: none;
}

#zoom-indicator.visible {
  opacity: 1;
}

#zoom-icon {
  font-size: 15px;
  color: #1472FF;
  line-height: 1;
}

.zoom-controls {
  position: fixed;
  bottom: 36px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 12px;
  background: rgba(255, 255, 255, 0.9);
  padding: 8px 16px;
  border-radius: 20px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  z-index: 15;
  will-change: transform, opacity;
}
</style>
