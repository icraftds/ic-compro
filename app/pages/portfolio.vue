<template>
  <div class="container max-w-[1200px] mx-auto px-5 pt-[100px] pb-[60px] relative z-[1]">
    <div class="section-header text-center mb-[60px]">
      <h1 class="text-[2.8rem] md:text-[3.8rem] m-0 mb-[15px]">
        Karya <span>Kami</span>
      </h1>
      <p class="text-[1.1rem] text-[var(--text-muted)] max-w-[600px] mx-auto">
        Berbagai mahakarya digital dan website yang telah kami rancang untuk memajukan bisnis dan studi para klien kami.
      </p>
    </div>

    <div class="portfolio-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-[40px]">
      <div
        v-for="(item, idx) in portfolioItems"
        :key="item.title"
        class="portfolio-card"
      >
        <div
          class="portfolio-img-wrapper"
          :style="{
            background:
              idx % 2 === 0
                ? 'linear-gradient(45deg, #1e293b, #0f172a)'
                : 'linear-gradient(45deg, #0f172a, #1e293b)'
          }"
        >
          <div class="img-overlay"></div>
        </div>
        <div class="portfolio-info">
          <h3>{{ item.title }}</h3>
          <p>{{ item.category }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'subpage'
})

useHead({
  title: 'Portofolio - iCraft'
})

const portfolioItems = [
  { title: 'Sistem Absensi Kampus', category: 'Web App / Skripsi' },
  { title: 'Company Profile BEM', category: 'Web Design / Organisasi' },
  { title: 'E-Commerce Fashion', category: 'Fullstack / UMKM' },
  { title: 'Sistem Kasir (POS)', category: 'Web App / Skripsi' },
  { title: 'Landing Page SaaS', category: 'UI/UX Design / Startup' },
  { title: 'IoT Dashboard', category: 'Dashboard / Skripsi' }
]
</script>

<style scoped>
.section-header h1 {
  font-family: 'Fredoka', sans-serif;
  text-shadow: 0 0 20px rgba(0, 240, 255, 0.1);
}

.section-header h1 span {
  background: linear-gradient(135deg, var(--primary), var(--primary-dark));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.portfolio-grid {
  perspective: 1500px;
}

.portfolio-card {
  position: relative;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-top: 1px solid rgba(255, 255, 255, 1);
  border-left: 1px solid rgba(255, 255, 255, 1);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 15px;
  transition: all 0.6s cubic-bezier(0.25, 0.8, 0.25, 1);
  transform-style: preserve-3d;
}

.portfolio-img-wrapper {
  width: 100%;
  height: 200px;
  border-radius: 12px;
  overflow: hidden;
  position: relative;
  background: rgba(0, 0, 0, 0.1);
  transform: translateZ(20px);
}

.portfolio-img-wrapper::before {
  content: '<iCraft />';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-family: 'Fredoka', sans-serif;
  font-size: 1.5rem;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.1);
}

.img-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(to bottom, transparent, rgba(0, 0, 0, 0.8));
  opacity: 0;
  transition: opacity 0.3s;
}

.portfolio-card:hover .img-overlay {
  opacity: 1;
}

.portfolio-info {
  margin-top: 15px;
  transform: translateZ(30px);
  text-align: center;
}

.portfolio-info h3 {
  font-family: 'Fredoka', sans-serif;
  margin: 0 0 5px 0;
  font-size: 1.2rem;
  color: var(--text-dark);
}

.portfolio-info p {
  margin: 0;
  color: var(--primary);
  font-size: 0.9rem;
}

.portfolio-card:nth-child(odd) {
  transform: rotateY(15deg) rotateX(10deg);
}

.portfolio-card:nth-child(even) {
  transform: rotateY(-15deg) rotateX(10deg);
}

.portfolio-card:hover {
  transform: rotateY(0deg) rotateX(0deg) translateZ(40px) scale(1.05);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1), 0 0 20px rgba(0, 240, 255, 0.1);
  border-color: rgba(0, 240, 255, 0.15);
  z-index: 10;
}

@media (max-width: 640px) {
  .portfolio-card:nth-child(n) {
    transform: none;
  }
}
</style>

