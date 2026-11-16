<template>
  <div
    id="bottom-capsule"
    :style="{ transform: `translateX(-50%) translateY(${offsetY}px)` }"
  >
    <!-- Unstructured Folder Dock Top-Left Tab Ear (Glassmorphic) -->
    <div class="capsule-folder-tab" aria-hidden="true">
      <span class="folder-tab-dot"></span>
      <span class="folder-tab-line"></span>
      <svg class="folder-tab-fillet" viewBox="0 0 24 24" fill="none">
        <path d="M0 0 C0 14 10 24 24 24 L0 24 Z" fill="rgba(255, 255, 255, 0.42)" />
      </svg>
    </div>

    <!-- 1. IC GAME-Z: Glassmorphic Game Controller Shape + Gradient -->
    <a
      :href="settings.gamezUrl || 'https://gamez.icraftds.id'"
      target="_blank"
      rel="noopener noreferrer"
      class="btn-unstructured btn-controller"
      data-track-label="iC Game-Z (Bottom Dock)"
      data-track-category="ecosystem"
    >
      <svg class="btn-shape-svg" viewBox="0 0 220 68" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <!-- Translucent Purple-Violet Glass Gradient -->
          <linearGradient id="grad-gamez" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#8B5CF6" stop-opacity="0.76" />
            <stop offset="55%" stop-color="#A855F7" stop-opacity="0.66" />
            <stop offset="100%" stop-color="#C084FC" stop-opacity="0.58" />
          </linearGradient>
          <!-- Top Glass Specular Sheen -->
          <linearGradient id="sheen-gamez" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.48" />
            <stop offset="50%" stop-color="#ffffff" stop-opacity="0.08" />
            <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
          </linearGradient>
          <!-- Glass Border Gradient -->
          <linearGradient id="border-glass" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.95" />
            <stop offset="50%" stop-color="#ffffff" stop-opacity="0.65" />
            <stop offset="100%" stop-color="#ffffff" stop-opacity="0.88" />
          </linearGradient>
        </defs>
        <!-- Left & Right Frosted Shoulder Bumpers (L1 / R1) -->
        <path
          d="M 32,6 L 70,6 Q 76,6 78,12 L 26,12 Q 28,6 32,6 Z"
          fill="rgba(139, 92, 246, 0.52)"
          stroke="rgba(255, 255, 255, 0.78)"
          stroke-width="1.2"
        />
        <path
          d="M 150,6 L 188,6 Q 192,6 194,12 L 142,12 Q 144,6 150,6 Z"
          fill="rgba(168, 85, 247, 0.52)"
          stroke="rgba(255, 255, 255, 0.78)"
          stroke-width="1.2"
        />
        <!-- Translucent Glass Depth Rim (Bottom Refraction) -->
        <path
          class="shape-extrusion"
          d="M 28,13
             C 42,13 62,13 74,16
             L 146,16
             C 158,13 178,13 192,13
             C 206,13 215,24 216,40
             C 217,54 207,63 193,63
             C 181,63 172,52 158,50
             L 62,50
             C 48,52 39,63 27,63
             C 13,63 3,54 4,40
             C 5,24 14,13 28,13 Z"
          fill="rgba(109, 40, 217, 0.32)"
        />
        <!-- Main Glass Controller Body -->
        <path
          class="shape-face"
          d="M 28,10
             C 42,10 62,10 74,13
             L 146,13
             C 158,10 178,10 192,10
             C 206,10 215,21 216,37
             C 217,51 207,60 193,60
             C 181,60 172,49 158,47
             L 62,47
             C 48,49 39,60 27,60
             C 13,60 3,51 4,37
             C 5,21 14,10 28,10 Z"
          fill="url(#grad-gamez)"
        />
        <!-- Inner Top Specular Glass Reflection -->
        <path
          d="M 28,10
             C 42,10 62,10 74,13
             L 146,13
             C 158,10 178,10 192,10
             C 206,10 215,21 216,37
             C 217,51 207,60 193,60
             C 181,60 172,49 158,47
             L 62,47
             C 48,49 39,60 27,60
             C 13,60 3,51 4,37
             C 5,21 14,10 28,10 Z"
          fill="url(#sheen-gamez)"
          stroke="url(#border-glass)"
          stroke-width="1.6"
          stroke-linejoin="round"
        />
      </svg>

      <span class="btn-content">
        <!-- Gamepad / Controller Icon -->
        <svg class="controller-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="6" y1="12" x2="10" y2="12" />
          <line x1="8" y1="10" x2="8" y2="14" />
          <line x1="15" y1="13" x2="15.01" y2="13" stroke-width="3" />
          <line x1="18" y1="11" x2="18.01" y2="11" stroke-width="3" />
          <rect x="2" y="6" width="20" height="12" rx="6" />
        </svg>
        <span>IC GAME-Z</span>
      </span>
    </a>

    <!-- 2. IC MARKET: Shopping Bag / Retail Bag Silhouette + Cyan-Blue Gradient -->
    <a
      :href="settings.marketUrl || 'https://market.icraftds.id'"
      target="_blank"
      rel="noopener noreferrer"
      class="btn-unstructured btn-market-bag"
      data-track-label="iC-Market (Bottom Dock)"
      data-track-category="ecosystem"
    >
      <svg class="btn-shape-svg" viewBox="0 0 216 68" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="grad-market-bag" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#188bf6" stop-opacity="0.78" />
            <stop offset="55%" stop-color="#0ea5e9" stop-opacity="0.68" />
            <stop offset="100%" stop-color="#00d2ff" stop-opacity="0.60" />
          </linearGradient>
          <linearGradient id="sheen-market-bag" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.52" />
            <stop offset="50%" stop-color="#ffffff" stop-opacity="0.08" />
            <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
          </linearGradient>
        </defs>
        <!-- Translucent 3D Depth Rim (Bottom Shadow of Bag) -->
        <path
          class="shape-extrusion"
          d="M 18,16
             L 72,16
             C 72,2 144,2 144,16
             L 198,16
             Q 206,16 208,22
             L 204,57
             Q 202,63 194,63
             L 22,63
             Q 14,63 12,57
             L 8,22
             Q 10,16 18,16 Z"
          fill="rgba(2, 132, 199, 0.32)"
        />
        <!-- Main Shopping Bag with Arched Handle (fill-rule="evenodd" for handle aperture) -->
        <path
          class="shape-face"
          fill-rule="evenodd"
          d="M 18,13
             L 72,13
             C 72,-1 144,-1 144,13
             L 198,13
             Q 206,13 208,19
             L 204,54
             Q 202,60 194,60
             L 22,60
             Q 14,60 12,54
             L 8,19
             Q 10,13 18,13 Z
             M 80,13
             C 80,5 136,5 136,13 Z"
          fill="url(#grad-market-bag)"
        />
        <!-- Specular Glass Highlight & Border -->
        <path
          fill-rule="evenodd"
          d="M 18,13
             L 72,13
             C 72,-1 144,-1 144,13
             L 198,13
             Q 206,13 208,19
             L 204,54
             Q 202,60 194,60
             L 22,60
             Q 14,60 12,54
             L 8,19
             Q 10,13 18,13 Z
             M 80,13
             C 80,5 136,5 136,13 Z"
          fill="url(#sheen-market-bag)"
          stroke="url(#border-glass)"
          stroke-width="1.6"
          stroke-linejoin="round"
        />
        <!-- Shopping Bag Top Fold / Cuff Crease -->
        <path
          d="M 16,19 L 72,19 M 144,19 L 200,19"
          stroke="rgba(255, 255, 255, 0.6)"
          stroke-width="1.5"
          stroke-linecap="round"
        />
        <!-- Handle Attachment Tabs -->
        <rect x="70" y="11" width="6" height="5" rx="1.5" fill="rgba(255,255,255,0.75)" />
        <rect x="140" y="11" width="6" height="5" rx="1.5" fill="rgba(255,255,255,0.75)" />
      </svg>

      <span class="btn-content bag-content">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2.3"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <circle cx="9" cy="21" r="1"></circle>
          <circle cx="20" cy="21" r="1"></circle>
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
        </svg>
        <span>IC MARKET</span>
      </span>
    </a>

    <!-- 3. BUY US COFFEE: Barista Coffee Cup on Saucer with Rising Aroma Steam + Amber Gradient -->
    <NuxtLink
      ref="coffeeLinkRef"
      to="/buyuscoffee"
      class="btn-unstructured btn-coffee-cup"
      :class="{ 'climbing-coffee': isClimbing }"
      :style="coffeeStyle"
    >
      <svg class="btn-shape-svg" viewBox="0 0 216 68" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="grad-coffee-cup" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#EA580C" stop-opacity="0.84" />
            <stop offset="48%" stop-color="#F97316" stop-opacity="0.74" />
            <stop offset="100%" stop-color="#FBBF24" stop-opacity="0.66" />
          </linearGradient>
          <linearGradient id="sheen-coffee-cup" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.55" />
            <stop offset="45%" stop-color="#ffffff" stop-opacity="0.10" />
            <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
          </linearGradient>
          <linearGradient id="steam-glow" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.92" />
            <stop offset="60%" stop-color="#fed7aa" stop-opacity="0.68" />
            <stop offset="100%" stop-color="#f97316" stop-opacity="0" />
          </linearGradient>
        </defs>

        <!-- Animated Rising Aroma Steam Wisps -->
        <g class="steam-wisps" stroke="url(#steam-glow)" stroke-linecap="round" fill="none">
          <path d="M 80,10 C 76,5 84,2 80,-3" stroke-width="2.4" />
          <path d="M 108,9 C 104,4 112,1 108,-4" stroke-width="2.8" />
          <path d="M 136,10 C 132,5 140,2 136,-3" stroke-width="2.4" />
        </g>

        <!-- Translucent 3D Depth Rim (Bottom Shadow of Saucer Base) -->
        <path
          class="shape-extrusion"
          d="M 14,16
             Q 108,19 202,16
             Q 208,22 205,35
             L 194,52
             C 202,55 206,59 204,63
             C 200,66 186,66 172,66
             L 44,66
             C 30,66 16,66 12,63
             C 10,59 14,55 22,52
             L 11,35
             Q 8,22 14,16 Z"
          fill="rgba(194, 65, 12, 0.32)"
        />

        <!-- Saucer Base Plate (Tatakan Cangkir Bawah) -->
        <path
          d="M 14,53
             C 8,56 12,60 28,61
             L 188,61
             C 204,60 208,56 202,53
             C 196,51 186,51 178,51
             L 38,51
             C 30,51 20,51 14,53 Z"
          fill="url(#grad-coffee-cup)"
          stroke="url(#border-glass)"
          stroke-width="1.3"
        />

        <!-- Main Coffee Cup Body (Barista Latte Cup Silhouette) -->
        <path
          class="shape-face"
          d="M 14,13
             Q 108,16 202,13
             Q 208,14 205,21
             L 192,47
             Q 188,53 178,53
             L 38,53
             Q 28,53 24,47
             L 11,21
             Q 8,14 14,13 Z"
          fill="url(#grad-coffee-cup)"
        />

        <!-- Specular Glass Sheen & Refraction Rim -->
        <path
          d="M 14,13
             Q 108,16 202,13
             Q 208,14 205,21
             L 192,47
             Q 188,53 178,53
             L 38,53
             Q 28,53 24,47
             L 11,21
             Q 8,14 14,13 Z"
          fill="url(#sheen-coffee-cup)"
          stroke="url(#border-glass)"
          stroke-width="1.6"
          stroke-linejoin="round"
        />

        <!-- Porcelain Cup Rim Lip -->
        <path
          d="M 14,13 Q 108,16 202,13"
          stroke="rgba(255, 255, 255, 0.9)"
          stroke-width="2.2"
          stroke-linecap="round"
        />

        <!-- Hot Coffee Crema Glow Line -->
        <path
          d="M 18,17 Q 108,20 198,17"
          stroke="rgba(255, 237, 213, 0.45)"
          stroke-width="1.5"
          stroke-linecap="round"
        />
      </svg>

      <span class="btn-content coffee-content">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2.3"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M18 8h1a4 4 0 0 1 0 8h-1"></path>
          <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path>
          <line x1="6" y1="1" x2="6" y2="4"></line>
          <line x1="10" y1="1" x2="10" y2="4"></line>
          <line x1="14" y1="1" x2="14" y2="4"></line>
        </svg>
        <span>BUY US COFFEE</span>
      </span>
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
import { ref, onUnmounted } from 'vue'

defineProps<{
  offsetY: number
}>()

const { settings } = useCms()

const coffeeLinkRef = ref<{ $el?: HTMLElement } | HTMLElement | null>(null)
const isClimbing = ref(false)
const coffeeStyle = ref<Record<string, string>>({})

let t1: ReturnType<typeof setTimeout> | null = null
let t2: ReturnType<typeof setTimeout> | null = null
let t3: ReturnType<typeof setTimeout> | null = null

function clearTimers() {
  if (t1) clearTimeout(t1)
  if (t2) clearTimeout(t2)
  if (t3) clearTimeout(t3)
}

function getCoffeeEl(): HTMLElement | null {
  if (!coffeeLinkRef.value) return null
  return '$el' in coffeeLinkRef.value ? (coffeeLinkRef.value.$el as HTMLElement) : (coffeeLinkRef.value as HTMLElement)
}

function triggerCoffeeAnimation(input1El: HTMLElement | null, input2El: HTMLElement | null) {
  clearTimers()
  t1 = setTimeout(() => {
    const coffeeBtn = getCoffeeEl()
    if (!coffeeBtn || !input1El || !input2El) return

    const rect1 = input1El.getBoundingClientRect()
    const rect2 = input2El.getBoundingClientRect()
    const btnRect = coffeeBtn.getBoundingClientRect()

    const gapY = rect1.bottom + (rect2.top - rect1.bottom) / 2
    const gapX = rect1.left + rect1.width / 2

    const deltaX = gapX - (btnRect.left + btnRect.width / 2)
    const deltaY = gapY - (btnRect.top + btnRect.height / 2)

    coffeeStyle.value = {
      transition: 'transform 0.8s cubic-bezier(0.5, 0, 0.75, 0)',
      transform: `translate(${deltaX}px, ${deltaY}px) rotate(45deg)`
    }

    t2 = setTimeout(() => {
      coffeeStyle.value = {
        transition: 'none',
        '--dx': `${deltaX}px`,
        '--dy': `${deltaY}px`
      }
      isClimbing.value = true

      t3 = setTimeout(() => {
        isClimbing.value = false
        coffeeStyle.value = {
          transform: '',
          transition: 'all 0.3s ease'
        }
      }, 2000)
    }, 1500)
  }, 500)
}

function resetCoffeeAnimation() {
  clearTimers()
  isClimbing.value = false
  coffeeStyle.value = {
    transform: '',
    transition: 'all 0.3s ease'
  }
}

onUnmounted(() => {
  clearTimers()
})

defineExpose({
  triggerCoffeeAnimation,
  resetCoffeeAnimation
})
</script>

<style scoped>
#bottom-capsule {
  position: fixed;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 9999999;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  /* Navbar-Matching Frosted Glassmorphism */
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.46) 0%, rgba(226, 242, 255, 0.28) 100%);
  border: 1px solid rgba(255, 255, 255, 0.82);
  border-radius: 0 28px 26px 22px;
  padding: 11px 18px 13px 18px;
  box-shadow:
    0 12px 34px rgba(15, 40, 80, 0.1),
    inset 0 1px 1.5px rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(18px) saturate(180%);
  -webkit-backdrop-filter: blur(18px) saturate(180%);
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1) !important;
}

/* Raised Top-Left Folder Tab Ear (Glassmorphic) */
.capsule-folder-tab {
  position: absolute;
  top: -18px;
  left: -1px;
  width: 116px;
  height: 19px;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.52) 0%, rgba(226, 242, 255, 0.32) 100%);
  backdrop-filter: blur(18px) saturate(180%);
  -webkit-backdrop-filter: blur(18px) saturate(180%);
  border-top: 1px solid rgba(255, 255, 255, 0.86);
  border-left: 1px solid rgba(255, 255, 255, 0.86);
  border-radius: 14px 14px 0 0;
  display: flex;
  align-items: center;
  gap: 6px;
  padding-left: 14px;
  pointer-events: none;
}

.folder-tab-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #1472FF;
  opacity: 0.8;
}

.folder-tab-line {
  width: 36px;
  height: 3px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.75);
}

.folder-tab-fillet {
  position: absolute;
  bottom: 0;
  right: -23px;
  width: 24px;
  height: 24px;
  pointer-events: none;
}

/* Unstructured Glassmorphic Gradient Buttons */
.btn-unstructured {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 14px 25px 16px 25px;
  font-family: 'Fredoka', sans-serif;
  cursor: pointer;
  color: #ffffff !important;
  font-weight: 700;
  font-size: 14.5px;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  text-shadow: 0 1px 6px rgba(15, 23, 42, 0.22);
  text-decoration: none;
  white-space: nowrap;
  transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), filter 0.25s ease;
}

.btn-controller {
  padding: 14px 27px 17px 27px;
  filter: drop-shadow(0 8px 18px rgba(139, 92, 246, 0.24));
}

.btn-market-bag {
  padding: 17px 25px 14px 25px;
  filter: drop-shadow(0 8px 18px rgba(14, 165, 233, 0.24));
}

.btn-coffee-cup {
  padding: 14px 26px 16px 26px;
  filter: drop-shadow(0 8px 18px rgba(234, 88, 12, 0.28));
}

.btn-shape-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;
  overflow: visible;
}

.steam-wisps path {
  animation: steamRise 3s ease-in-out infinite alternate;
}

.steam-wisps path:nth-child(2) {
  animation-delay: 0.6s;
}

.steam-wisps path:nth-child(3) {
  animation-delay: 1.2s;
}

@keyframes steamRise {
  0% {
    transform: translateY(0);
    opacity: 0.55;
  }
  100% {
    transform: translateY(-2.5px);
    opacity: 0.95;
  }
}

.btn-unstructured:hover {
  transform: translateY(-2px) scale(1.03);
  filter: brightness(1.07) drop-shadow(0 12px 24px rgba(20, 114, 255, 0.22));
}

.btn-controller:hover {
  filter: brightness(1.07) drop-shadow(0 12px 24px rgba(139, 92, 246, 0.36));
}

.btn-market-bag:hover {
  filter: brightness(1.07) drop-shadow(0 12px 24px rgba(14, 165, 233, 0.36));
}

.btn-coffee-cup:hover {
  filter: brightness(1.07) drop-shadow(0 12px 24px rgba(249, 115, 22, 0.38));
}

.btn-unstructured:active {
  transform: translateY(2px) scale(0.99);
}

.btn-content {
  position: relative;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 9px;
}

.btn-content svg {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}

.controller-icon {
  width: 22px !important;
  height: 22px !important;
  transform: rotate(-8deg);
  transition: transform 0.25s ease;
}

.btn-controller:hover .controller-icon {
  transform: rotate(0deg) scale(1.1);
}

@keyframes climbBack {
  0% { transform: translate(var(--dx), var(--dy)) rotate(45deg); }
  12% { transform: translate(calc(var(--dx) * 0.88), calc(var(--dy) * 0.88)) rotate(15deg); }
  25% { transform: translate(calc(var(--dx) * 0.75), calc(var(--dy) * 0.75)) rotate(-15deg); }
  37% { transform: translate(calc(var(--dx) * 0.62), calc(var(--dy) * 0.62)) rotate(15deg); }
  50% { transform: translate(calc(var(--dx) * 0.50), calc(var(--dy) * 0.50)) rotate(-15deg); }
  62% { transform: translate(calc(var(--dx) * 0.38), calc(var(--dy) * 0.38)) rotate(15deg); }
  75% { transform: translate(calc(var(--dx) * 0.25), calc(var(--dy) * 0.25)) rotate(-15deg); }
  88% { transform: translate(calc(var(--dx) * 0.12), calc(var(--dy) * 0.12)) rotate(15deg); }
  100% { transform: translate(0, 0) rotate(0deg); }
}

.climbing-coffee {
  animation: climbBack 2s linear forwards !important;
}

@media (max-width: 640px) {
  #bottom-capsule {
    bottom: 14px;
    max-width: calc(100vw - 14px);
    padding: 7px 9px 9px;
    gap: 4px;
    border-radius: 0 18px 18px 14px;
  }

  .capsule-folder-tab {
    top: -12px;
    width: 72px;
    height: 13px;
    border-radius: 9px 9px 0 0;
    padding-left: 9px;
  }

  .folder-tab-dot {
    width: 4px;
    height: 4px;
  }

  .folder-tab-line {
    width: 22px;
    height: 2px;
  }

  .folder-tab-fillet {
    right: -15px;
    width: 16px;
    height: 16px;
  }

  .btn-unstructured {
    padding: 9px 11px 11px 11px;
    font-size: 9.5px;
  }

  .btn-controller {
    padding: 9px 12px 11px 12px;
  }

  .btn-market-bag {
    padding: 11px 12px 9px 12px;
  }

  .btn-coffee-cup {
    padding: 9px 12px 11px 12px;
  }

  .btn-content {
    gap: 4px;
  }

  .btn-content svg {
    width: 13px;
    height: 13px;
  }

  .controller-icon {
    width: 14px !important;
    height: 14px !important;
  }
}
</style>

