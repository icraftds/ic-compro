<template>
  <div>
    <div
      id="ourClientSheetOverlay"
      :class="{ active: open }"
      @click="emit('close')"
    ></div>
    <div id="ourClientSheet" ref="sheetRef" :class="{ active: open }">
      <div class="sheet-drag-handle" @click="emit('close')"></div>
      <div class="sheet-header-box">
        <h2>Dipercaya oleh Inovator Global</h2>
        <p>
          Dari perusahaan teknologi terkemuka hingga startup disruptif, kami membangun ekosistem digital berskala enterprise dengan standar tertinggi.
        </p>
      </div>

      <div class="sheet-marquee">
        <div class="sheet-marquee-inner">
          <template v-for="setIdx in 2" :key="setIdx">
            <div v-for="brand in brands" :key="`${setIdx}-${brand.name}`" class="sheet-logo-item">
              <i :class="brand.icon"></i> {{ brand.name }}
            </div>
          </template>
        </div>
      </div>

      <div class="sheet-bento">
        <div
          v-for="item in testimonials"
          :key="item.author"
          class="sheet-card"
          :class="{ large: item.large }"
        >
          <i class="fa-solid fa-quote-left sheet-quote-icon"></i>
          <div class="sheet-review">"{{ item.review }}"</div>
          <div class="sheet-author">
            <div class="sheet-avatar">{{ item.initial }}</div>
            <div class="sheet-author-info">
              <h4>{{ item.author }}</h4>
              <p>{{ item.role }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

defineProps<{
  open: boolean
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

const sheetRef = ref<HTMLElement | null>(null)

const brands = [
  { name: 'Apple', icon: 'fa-brands fa-apple' },
  { name: 'Google', icon: 'fa-brands fa-google' },
  { name: 'AWS', icon: 'fa-brands fa-aws' },
  { name: 'Microsoft', icon: 'fa-brands fa-microsoft' },
  { name: 'Stripe', icon: 'fa-brands fa-stripe' },
  { name: 'Figma', icon: 'fa-brands fa-figma' }
]

const testimonials = [
  {
    large: true,
    initial: 'S',
    author: 'Sarah Jenkins',
    role: 'CTO, CloudTech Solutions',
    review:
      'iCraft membantu kami bermigrasi dari sistem monolitik lama ke arsitektur microservices modern tanpa downtime sedikitpun. Kecepatan loading meningkat 400% dan latensi turun drastis. Kode yang mereka tulis sangat rapi layaknya standar Silicon Valley.'
  },
  {
    large: false,
    initial: 'M',
    author: 'Michael Chen',
    role: 'Product Lead, CreativStudio',
    review:
      'Desain UI/UX yang mereka hasilkan sangat luar biasa elegan dan intuitif. Konversi pengguna aktif kami meningkat 45% dalam sebulan pertama sejak peluncuran ulang aplikasi.'
  },
  {
    large: false,
    initial: 'B',
    author: 'Budi Santoso',
    role: 'VP of Engineering, PayNusantara',
    review:
      'Infrastruktur backend yang sangat cepat dan aman. Mereka memastikan integrasi payment gateway kami berjalan tanpa hambatan dengan keamanan tingkat bank.'
  }
]

defineExpose({
  sheetRef
})
</script>

<style scoped>
#ourClientSheetOverlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(5px);
  -webkit-backdrop-filter: blur(5px);
  z-index: 1000;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.4s ease;
}

#ourClientSheetOverlay.active {
  opacity: 1;
  pointer-events: auto;
}

#ourClientSheet {
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%) translateY(100%);
  width: 100%;
  max-width: 1100px;
  max-height: calc(100vh - 180px);
  overflow-y: auto;
  background: #ffffff;
  border-radius: 40px 40px 0 0;
  padding: 30px 40px 60px;
  box-sizing: border-box;
  box-shadow: 0 -20px 50px rgba(0, 0, 0, 0.1);
  z-index: 1001;
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
  font-family: 'Fredoka', sans-serif;
}

#ourClientSheet.active {
  transform: translateX(-50%) translateY(0);
}

#ourClientSheet::-webkit-scrollbar {
  width: 6px;
}

#ourClientSheet::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.15);
  border-radius: 4px;
}

.sheet-drag-handle {
  width: 50px;
  height: 5px;
  background: #e2e8f0;
  border-radius: 10px;
  margin: 0 auto 30px;
  cursor: pointer;
  transition: background 0.3s;
}

.sheet-drag-handle:hover {
  background: #cbd5e1;
}

.sheet-header-box {
  text-align: center;
  margin-bottom: 40px;
}

.sheet-header-box h2 {
  font-family: 'Fredoka', sans-serif;
  font-size: 2.5rem;
  color: #0f172a;
  margin: 0 0 10px;
}

.sheet-header-box p {
  font-size: 1.05rem;
  color: #64748b;
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
}

.sheet-marquee {
  display: flex;
  overflow: hidden;
  gap: 40px;
  padding: 20px 0;
  margin-bottom: 50px;
  mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
  -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
}

.sheet-marquee-inner {
  display: flex;
  gap: 40px;
  animation: scroll-left 25s linear infinite;
}

@keyframes scroll-left {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(calc(-50% - 20px));
  }
}

.sheet-logo-item {
  display: flex;
  align-items: center;
  gap: 12px;
  font-family: 'Fredoka', sans-serif;
  font-size: 1.4rem;
  font-weight: 600;
  color: #cbd5e1;
  transition: all 0.3s ease;
}

.sheet-logo-item i {
  font-size: 2rem;
}

.sheet-logo-item:hover {
  color: #1472FF;
  transform: scale(1.05);
}

.sheet-bento {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.sheet-card {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 20px;
  padding: 30px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: all 0.3s ease;
}

.sheet-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.04);
  border-color: #cbd5e1;
  background: #ffffff;
}

.sheet-card.large {
  grid-column: span 2;
}

.sheet-quote-icon {
  font-size: 1.5rem;
  color: #1472FF;
  opacity: 0.3;
  margin-bottom: 15px;
}

.sheet-review {
  font-size: 1.05rem;
  color: #334155;
  line-height: 1.7;
  font-weight: 500;
  margin-bottom: 25px;
}

.sheet-author {
  display: flex;
  align-items: center;
  gap: 15px;
}

.sheet-avatar {
  width: 45px;
  height: 45px;
  border-radius: 50%;
  background: #eff6ff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  color: #1472FF;
  font-weight: 700;
  font-family: 'Fredoka', sans-serif;
}

.sheet-author-info h4 {
  margin: 0 0 3px;
  font-family: 'Fredoka', sans-serif;
  font-size: 1.1rem;
  color: #0f172a;
}

.sheet-author-info p {
  margin: 0;
  font-size: 0.85rem;
  color: #64748b;
}

@media (max-width: 768px) {
  .sheet-bento {
    grid-template-columns: 1fr;
  }
  .sheet-card.large {
    grid-column: span 1;
  }
}
</style>

