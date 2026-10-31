<template>
  <div
    id="bottom-capsule"
    :style="{ transform: `translateX(-50%) translateY(${offsetY}px)` }"
  >
    <a
      href="https://gamez.icraftds.id/"
      target="_blank"
      rel="noopener noreferrer"
      class="btn-3d-pill btn-market"
    >
      <i class="fa-solid fa-rocket" style="transform: rotate(-15deg);"></i> IC GAME-Z
    </a>
    <a
      href="https://market.icraftds.id/"
      target="_blank"
      rel="noopener noreferrer"
      class="btn-3d-pill"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <circle cx="9" cy="21" r="1"></circle>
        <circle cx="20" cy="21" r="1"></circle>
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
      </svg>
      IC MARKET
    </a>
    <NuxtLink
      ref="coffeeLinkRef"
      to="/buyuscoffee"
      class="btn-3d-pill btn-coffee"
      :class="{ 'climbing-coffee': isClimbing }"
      :style="coffeeStyle"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M18 8h1a4 4 0 0 1 0 8h-1"></path>
        <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path>
        <line x1="6" y1="1" x2="6" y2="4"></line>
        <line x1="10" y1="1" x2="10" y2="4"></line>
        <line x1="14" y1="1" x2="14" y2="4"></line>
      </svg>
      BUY US COFFEE
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
import { ref, onUnmounted } from 'vue'

defineProps<{
  offsetY: number
}>()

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
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid rgba(255, 255, 255, 0.95);
  border-radius: 999px;
  padding: 12px 20px 20px 20px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1), inset 0 2px 4px rgba(255, 255, 255, 1);
  backdrop-filter: blur(20px);
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1) !important;
}

.btn-3d-pill {
  background: linear-gradient(90deg, #188bf6 0%, #00d2ff 100%);
  border: 4px solid #ffffff;
  border-radius: 999px;
  padding: 12px 24px;
  font-family: 'Fredoka', sans-serif;
  cursor: pointer;
  color: #ffffff !important;
  font-weight: 800;
  font-size: 15px;
  letter-spacing: 0.5px;
  display: flex;
  align-items: center;
  gap: 10px;
  box-shadow: 0 6px 0 #0093e9, 0 10px 20px rgba(24, 139, 246, 0.25);
  transition: all 0.15s cubic-bezier(0.4, 0, 0.2, 1);
  text-transform: uppercase;
  text-shadow: 1px 1px 0 rgba(0, 0, 0, 0.1);
  text-decoration: none;
  white-space: nowrap;
}

.btn-3d-pill:hover {
  transform: translateY(2px);
  box-shadow: 0 4px 0 #0093e9, 0 12px 24px rgba(24, 139, 246, 0.35);
  filter: brightness(1.05);
}

.btn-3d-pill:active {
  transform: translateY(6px);
  box-shadow: 0 0px 0 #0093e9, 0 4px 8px rgba(24, 139, 246, 0.25);
}

.btn-3d-pill i,
.btn-3d-pill svg {
  font-size: 20px;
  width: 20px;
  height: 20px;
}

.btn-3d-pill.btn-market {
  background: linear-gradient(90deg, #8B5CF6 0%, #C084FC 100%);
  box-shadow: 0 6px 0 #6D28D9, 0 10px 20px rgba(139, 92, 246, 0.25);
}

.btn-3d-pill.btn-market:hover {
  box-shadow: 0 4px 0 #6D28D9, 0 12px 24px rgba(139, 92, 246, 0.35);
}

.btn-3d-pill.btn-market:active {
  box-shadow: 0 0px 0 #6D28D9, 0 4px 8px rgba(139, 92, 246, 0.25);
}

.btn-3d-pill.btn-coffee {
  background: linear-gradient(90deg, #F97316 0%, #FBBF24 100%);
  box-shadow: 0 6px 0 #C2410C, 0 10px 20px rgba(249, 115, 22, 0.25);
}

.btn-3d-pill.btn-coffee:hover {
  box-shadow: 0 4px 0 #D97706, 0 12px 24px rgba(245, 158, 11, 0.35);
}

.btn-3d-pill.btn-coffee:active {
  box-shadow: 0 0px 0 #C2410C, 0 4px 8px rgba(249, 115, 22, 0.25);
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
    max-width: calc(100vw - 16px);
    padding: 6px 8px 10px;
    gap: 5px;
  }
  .btn-3d-pill {
    padding: 7px 10px;
    font-size: 10px;
    gap: 5px;
    border-width: 2.5px;
    box-shadow: 0 4px 0 #0093e9, 0 6px 12px rgba(24, 139, 246, 0.2);
  }
  .btn-3d-pill.btn-market {
    box-shadow: 0 4px 0 #6D28D9, 0 6px 12px rgba(139, 92, 246, 0.2);
  }
  .btn-3d-pill.btn-coffee {
    box-shadow: 0 4px 0 #C2410C, 0 6px 12px rgba(249, 115, 22, 0.2);
  }
  .btn-3d-pill i,
  .btn-3d-pill svg {
    font-size: 13px;
    width: 13px;
    height: 13px;
  }
}
</style>

