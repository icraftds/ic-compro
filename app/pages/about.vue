<template>
  <div ref="pageRef" class="container max-w-[1200px] mx-auto px-6 relative z-[1]">
    <!-- HERO -->
    <section class="hero reveal active">
      <div class="hero-badge"><i class="fa-solid fa-bolt"></i> DIGITAL EXCELLENCE</div>
      <h1>
        Menembus Batas <br>
        <span class="gradient-text">Kreativitas & Teknologi</span>
      </h1>
      <p>
        Kami merancang dan mengembangkan ekosistem digital kelas enterprise. Melampaui standar estetika dengan performa infrastruktur tanpa kompromi.
      </p>
    </section>

    <!-- BENTO BOX VISION & MISSION -->
    <section>
      <div class="section-header reveal">
        <h2>Visi & <span class="gradient-text-2">Misi Kami</span></h2>
        <p>DNA inovasi yang mendorong kami menciptakan mahakarya digital.</p>
      </div>
      <div class="bento-grid">
        <div
          class="bento-card bento-large reveal"
          @mousemove="handleCardMouseMove"
          @mouseleave="handleCardMouseLeave"
        >
          <div class="bento-content">
            <i class="fa-solid fa-eye bento-icon" style="color: var(--primary);"></i>
            <h3>Visi Masa Depan</h3>
            <p>
              Menjadi arsitek utama peradaban digital modern. Kami meyakini bahwa teknologi bukan sekadar alat, melainkan medium seni untuk memecahkan kompleksitas bisnis skala global dengan keanggunan dan kecepatan.
            </p>
          </div>
        </div>

        <div
          class="bento-card bento-tall reveal"
          style="transition-delay: 0.1s;"
          @mousemove="handleCardMouseMove"
          @mouseleave="handleCardMouseLeave"
        >
          <div class="bento-content">
            <i class="fa-solid fa-rocket bento-icon" style="color: var(--accent-pink);"></i>
            <h3>Misi Penggerak</h3>
            <p>
              Memberdayakan perusahaan inovatif melalui otomasi infrastruktur cerdas, keamanan militer-grade, dan arsitektur desain yang begitu presisi sehingga Anda bisa fokus murni pada pertumbuhan bisnis tanpa friksi teknis.
            </p>
          </div>
        </div>

        <div
          class="bento-card bento-small-1 reveal"
          style="transition-delay: 0.2s;"
          @mousemove="handleCardMouseMove"
          @mouseleave="handleCardMouseLeave"
        >
          <div class="bento-content">
            <i class="fa-solid fa-shield-halved bento-icon" style="color: var(--accent-orange);"></i>
            <h3>Zero Compromise</h3>
            <p>Tidak ada celah untuk kegagalan dalam protokol keamanan kami.</p>
          </div>
        </div>

        <div
          class="bento-card bento-small-2 reveal"
          style="transition-delay: 0.3s;"
          @mousemove="handleCardMouseMove"
          @mouseleave="handleCardMouseLeave"
        >
          <div class="bento-content">
            <i class="fa-solid fa-heart bento-icon" style="color: var(--secondary);"></i>
            <h3>Crafted with Passion</h3>
            <p>Setiap baris kode ditulis dengan presisi tingkat tinggi.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ANIMATED STATS -->
    <section>
      <div ref="statsRef" class="stats-wrapper reveal">
        <div v-for="stat in stats" :key="stat.label" class="stat-item">
          <div class="stat-number">
            <span>{{ stat.display }}</span>{{ stat.suffix }}
          </div>
          <div class="stat-label">{{ stat.label }}</div>
        </div>
      </div>
    </section>

    <!-- INTERACTIVE TIMELINE -->
    <section>
      <div class="section-header reveal">
        <h2>Jejak <span class="gradient-text">Langkah</span></h2>
        <p>Evolusi kami dalam membangun ekosistem digital tanpa batas.</p>
      </div>
      <div ref="timelineRef" class="timeline">
        <div class="timeline-progress" :style="{ height: `${timelineProgress}%` }"></div>

        <div
          v-for="item in timelineItems"
          :key="item.year"
          class="timeline-item"
          :class="{ active: item.active }"
        >
          <div class="timeline-dot"></div>
          <div class="timeline-content">
            <div class="timeline-year">{{ item.year }}</div>
            <h3 class="timeline-title">{{ item.title }}</h3>
            <p style="color: var(--text-muted); font-size: 0.95rem; margin:0;">
              {{ item.description }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- CORE STRENGTHS (Isometric) -->
    <section class="reveal">
      <div class="section-header">
        <h2>Fondasi <span class="gradient-text-2">Kekuatan</span></h2>
        <p>Arsitektur kokoh yang melindungi dan mempercepat bisnis Anda.</p>
      </div>
      <div class="iso-section">
        <div class="iso-grid">
          <div
            v-for="(strength, idx) in strengths"
            :key="strength.title"
            class="iso-card"
            :class="`card-${idx + 1}`"
          >
            <div class="iso-content">
              <i :class="`${strength.icon} iso-icon`"></i>
              <h3>{{ strength.title }}</h3>
              <p>{{ strength.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- MEET THE CRAFTERS -->
    <section class="reveal">
      <div class="section-header">
        <h2>Meet the <span class="gradient-text">Crafters</span></h2>
        <p>Para arsitek di balik tirai kode iCraft.</p>
      </div>
      <div class="team-grid">
        <div v-for="member in team" :key="member.name" class="team-card">
          <div class="team-avatar" :style="{ background: member.gradient }">
            <div class="team-avatar-inner"><i :class="member.icon"></i></div>
          </div>
          <h3>{{ member.name }}</h3>
          <p>{{ member.role }}</p>
          <div style="color: var(--text-muted); font-size: 0.85rem;">
            {{ member.bio }}
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="reveal">
      <div class="cta-box">
        <h2>Jadilah Bagian dari <span class="gradient-text">Revolusi Digital</span></h2>
        <p style="font-size: 1.2rem; color: var(--text-muted); max-width: 600px; margin: 0 auto;">
          Hentikan kompromi. Mulai bangun ide spektakuler Anda bersama kami hari ini.
        </p>
        <NuxtLink to="/" class="cta-btn">
          Mulai Proyek Sekarang <i class="fa-solid fa-arrow-right" style="margin-left: 8px;"></i>
        </NuxtLink>
      </div>
    </section>

    <footer>
      <p>&copy; 2026 iCraft Digital Solutions. Engineered with perfection.</p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, onUnmounted } from 'vue'

definePageMeta({
  layout: 'subpage'
})

useHead({
  title: 'Tentang Kami - iCraft'
})

const pageRef = ref<HTMLElement | null>(null)
const statsRef = ref<HTMLElement | null>(null)
const timelineRef = ref<HTMLElement | null>(null)
const timelineProgress = ref(0)
let hasCounted = false

const stats = reactive([
  { target: 99.9, isFloat: true, display: '0', suffix: '%', label: 'Uptime Server' },
  { target: 150, isFloat: false, display: '0', suffix: '+', label: 'Proyek Selesai' },
  { target: 24, isFloat: false, display: '0', suffix: '/7', label: 'Dukungan Teknis' },
  { target: 10, isFloat: false, display: '0', suffix: 'M+', label: 'Baris Kode' }
])

const timelineItems = reactive([
  {
    year: '2023',
    title: 'Awal Mula Sebuah Ide',
    description:
      'Didirikan oleh sekelompok visioner yang lelah dengan infrastruktur web yang kaku. iCraft lahir dari sebuah garasi digital.',
    active: false
  },
  {
    year: '2024',
    title: 'Ekspansi Teknologi Inti',
    description:
      'Peluncuran iCraft Core Architecture. Memungkinkan skalabilitas server jutaan trafik tanpa hambatan berarti.',
    active: false
  },
  {
    year: '2025',
    title: 'Penghargaan Global',
    description:
      'Diakui sebagai "The Best Innovative Tech Solutions" oleh dewan digital internasional.',
    active: false
  },
  {
    year: 'Sekarang',
    title: 'Membentuk Masa Depan',
    description:
      'Berkomitmen terus menghadirkan karya-karya revolusioner yang memecah batas kemungkinan web modern.',
    active: false
  }
])

const strengths = [
  {
    icon: 'fa-solid fa-gauge-high',
    title: 'Kecepatan Cahaya',
    description: 'Beban muat dalam hitungan milidetik berkat optimasi server level mesin.'
  },
  {
    icon: 'fa-solid fa-lock',
    title: 'Benteng Baja',
    description: 'Enkripsi end-to-end dengan firewall adaptif yang menghalau ancaman secara real-time.'
  },
  {
    icon: 'fa-solid fa-wand-magic-sparkles',
    title: 'Estetika Magis',
    description: 'UI/UX yang dirancang tidak hanya untuk digunakan, tapi untuk dirasakan.'
  },
  {
    icon: 'fa-solid fa-code-branch',
    title: 'Skalabilitas Elastis',
    description: 'Otomatis mengalokasikan sumber daya saat trafik bisnis Anda meroket tiba-tiba.'
  }
]

const team = [
  {
    name: 'Irsyaad',
    role: 'Chief Technical Officer',
    icon: 'fa-solid fa-user-astronaut',
    gradient: 'linear-gradient(135deg, var(--primary), var(--secondary))',
    bio: 'Maestro infrastruktur server dengan pengalaman menundukkan ribuan bug.'
  },
  {
    name: 'Alex',
    role: 'Lead UI/UX Architect',
    icon: 'fa-solid fa-user-ninja',
    gradient: 'linear-gradient(135deg, var(--accent-pink), var(--accent-orange))',
    bio: 'Seniman piksel yang mengubah kerumitan menjadi antarmuka yang sangat anggun.'
  },
  {
    name: 'Sarah',
    role: 'Security Commander',
    icon: 'fa-solid fa-user-secret',
    gradient: 'linear-gradient(135deg, var(--secondary), var(--primary))',
    bio: 'Penjaga gerbang utama. Memastikan tidak ada celah sekecil apapun di sistem klien.'
  }
]

function handleCardMouseMove(e: MouseEvent) {
  const card = e.currentTarget as HTMLElement
  const rect = card.getBoundingClientRect()
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top
  const centerX = rect.width / 2
  const centerY = rect.height / 2
  const tiltX = ((y - centerY) / centerY) * 10
  const tiltY = ((centerX - x) / centerX) * 10
  card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`
}

function handleCardMouseLeave(e: MouseEvent) {
  const card = e.currentTarget as HTMLElement
  card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
}

const counterTimers: ReturnType<typeof setInterval>[] = []

function handleScroll() {
  const windowHeight = window.innerHeight

  // 1. Reveal sections
  if (pageRef.value) {
    const reveals = pageRef.value.querySelectorAll('.reveal')
    reveals.forEach((el) => {
      if (el.getBoundingClientRect().top < windowHeight - 100) {
        el.classList.add('active')
      }
    })
  }

  // 2. Animated counters
  if (!hasCounted && statsRef.value) {
    const rect = statsRef.value.getBoundingClientRect()
    if (rect.top < windowHeight - 50) {
      hasCounted = true
      stats.forEach((stat) => {
        const steps = 60
        const stepTime = 2000 / steps
        let current = 0
        const timer = setInterval(() => {
          current += stat.target / steps
          if (current >= stat.target) {
            stat.display = String(stat.target)
            clearInterval(timer)
          } else {
            stat.display = stat.isFloat ? current.toFixed(1) : String(Math.floor(current))
          }
        }, stepTime)
        counterTimers.push(timer)
      })
    }
  }

  // 3. Timeline progress
  if (timelineRef.value) {
    const rect = timelineRef.value.getBoundingClientRect()
    if (rect.top < windowHeight / 2) {
      const pct = ((windowHeight / 2 - rect.top) / rect.height) * 100
      timelineProgress.value = Math.max(0, Math.min(100, pct))
    }
    const domItems = timelineRef.value.querySelectorAll('.timeline-item')
    domItems.forEach((el, idx) => {
      if (el.getBoundingClientRect().top + 50 < windowHeight / 2 && timelineItems[idx]) {
        timelineItems[idx].active = true
      }
    })
  }
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  setTimeout(handleScroll, 100)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  counterTimers.forEach((t) => clearInterval(t))
})
</script>

<style scoped>
h1,
h2,
h3 {
  font-family: 'Fredoka', sans-serif;
  margin: 0;
}

.gradient-text {
  background: linear-gradient(135deg, var(--primary), var(--accent-pink));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.gradient-text-2 {
  background: linear-gradient(135deg, var(--accent-orange), #fbbf24);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

section {
  padding: 120px 0;
}

.hero {
  min-height: 100vh;
  padding: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.hero-badge {
  display: inline-block;
  padding: 8px 16px;
  background: rgba(0, 240, 255, 0.1);
  border: 1px solid rgba(0, 240, 255, 0.3);
  border-radius: 999px;
  color: var(--primary);
  font-weight: 600;
  margin-bottom: 24px;
  font-size: 0.9rem;
  letter-spacing: 1px;
}

.hero h1 {
  font-size: 5.5rem;
  line-height: 1.1;
  margin-bottom: 30px;
  text-shadow: 0 10px 30px rgba(0, 240, 255, 0.15);
}

.hero p {
  font-size: 1.3rem;
  color: var(--text-muted);
  max-width: 700px;
  line-height: 1.8;
  margin-bottom: 40px;
}

.section-header {
  text-align: center;
  margin-bottom: 60px;
}

.section-header h2 {
  font-size: 3.5rem;
  margin-bottom: 15px;
}

.section-header p {
  font-size: 1.1rem;
  color: var(--text-muted);
  max-width: 600px;
  margin: 0 auto;
}

.bento-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.bento-card {
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-radius: 30px;
  padding: 40px;
  backdrop-filter: blur(20px);
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;
  transform-style: preserve-3d;
}

.bento-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle at top right, var(--glow-color, rgba(255, 255, 255, 0.1)), transparent 70%);
  opacity: 0.5;
  z-index: 0;
  transition: opacity 0.3s ease;
}

.bento-card:hover {
  border-color: var(--glow-color);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.08), 0 0 30px var(--glow-color-dim);
}

.bento-card:hover::before {
  opacity: 1;
}

.bento-content {
  position: relative;
  z-index: 1;
  transform: translateZ(30px);
}

.bento-icon {
  font-size: 3rem;
  margin-bottom: 20px;
  display: inline-block;
}

.bento-card h3 {
  font-size: 1.8rem;
  margin-bottom: 15px;
}

.bento-card p {
  color: var(--text-muted);
  line-height: 1.6;
}

.bento-large {
  grid-column: span 2;
  --glow-color: rgba(20, 114, 255, 0.4);
  --glow-color-dim: rgba(20, 114, 255, 0.1);
}

.bento-tall {
  grid-row: span 2;
  --glow-color: rgba(236, 72, 153, 0.4);
  --glow-color-dim: rgba(236, 72, 153, 0.1);
}

.bento-small-1 {
  --glow-color: rgba(245, 158, 11, 0.4);
  --glow-color-dim: rgba(245, 158, 11, 0.1);
}

.bento-small-2 {
  --glow-color: rgba(139, 92, 246, 0.4);
  --glow-color-dim: rgba(139, 92, 246, 0.1);
}

.stats-wrapper {
  background: linear-gradient(135deg, rgba(20, 114, 255, 0.05), rgba(139, 92, 246, 0.05));
  border-radius: 40px;
  padding: 60px 40px;
  border: 1px solid rgba(255, 255, 255, 0.9);
  display: flex;
  justify-content: space-around;
  flex-wrap: wrap;
  gap: 40px;
  box-shadow: inset 0 0 40px rgba(255, 255, 255, 0.02);
}

.stat-item {
  text-align: center;
}

.stat-number {
  font-size: 4rem;
  font-family: 'Fredoka', sans-serif;
  font-weight: 800;
  color: var(--text-light);
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.stat-label {
  font-size: 1.1rem;
  color: var(--accent-pink);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 2px;
}

.timeline {
  position: relative;
  max-width: 800px;
  margin: 80px auto 0;
  padding: 40px 0;
}

.timeline::before {
  content: '';
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 4px;
  height: 100%;
  background: rgba(0, 0, 0, 0.05);
  border-radius: 4px;
}

.timeline-progress {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 4px;
  background: linear-gradient(to bottom, var(--primary), var(--accent-pink));
  border-radius: 4px;
  transition: height 0.2s ease-out;
  box-shadow: 0 0 20px var(--primary);
}

.timeline-item {
  position: relative;
  width: 50%;
  padding: 20px 40px;
  box-sizing: border-box;
  opacity: 0;
  transform: translateY(40px);
  transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

.timeline-item.active {
  opacity: 1;
  transform: translateY(0);
}

.timeline-item:nth-child(even) {
  left: 0;
  text-align: right;
}

.timeline-item:nth-child(odd) {
  left: 50%;
  text-align: left;
}

.timeline-dot {
  position: absolute;
  top: 30px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: var(--bg-color);
  border: 4px solid var(--text-muted);
  z-index: 2;
  transition: all 0.4s ease;
}

.timeline-item.active .timeline-dot {
  border-color: var(--primary);
  box-shadow: 0 0 15px var(--primary);
  background: #ffffff;
}

.timeline-item:nth-child(even) .timeline-dot {
  right: -10px;
}

.timeline-item:nth-child(odd) .timeline-dot {
  left: -10px;
}

.timeline-content {
  background: var(--glass-bg);
  padding: 30px;
  border-radius: 20px;
  border: 1px solid var(--glass-border);
  backdrop-filter: blur(10px);
  transition: transform 0.3s ease;
}

.timeline-content:hover {
  transform: translateY(-5px);
  border-color: rgba(0, 0, 0, 0.1);
}

.timeline-year {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--primary);
  margin-bottom: 10px;
  font-family: 'Fredoka', sans-serif;
}

.timeline-title {
  font-size: 1.2rem;
  margin-bottom: 10px;
  color: var(--text-light);
}

.iso-section {
  display: flex;
  justify-content: center;
  align-items: center;
  perspective: 2000px;
  padding: 40px 0 100px 0;
}

.iso-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 40px;
  transform: rotateX(55deg) rotateY(0deg) rotateZ(-40deg);
  transform-style: preserve-3d;
  transition: transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.iso-grid:hover {
  transform: rotateX(50deg) rotateY(0deg) rotateZ(-35deg) translateZ(20px);
}

.iso-card {
  position: relative;
  width: 280px;
  height: 260px;
  background: rgba(255, 255, 255, 0.7);
  border: 1px solid rgba(255, 255, 255, 1);
  backdrop-filter: blur(25px);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 30px 25px;
  transition: all 0.5s cubic-bezier(0.25, 0.8, 0.25, 1);
  transform-style: preserve-3d;
  border-radius: 24px;
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.05);
}

.card-1 { --iso-color: var(--primary); animation: swing-1 4s infinite ease-in-out; }
.card-2 { --iso-color: var(--accent-pink); animation: swing-1 4.5s infinite ease-in-out; animation-delay: -1s; }
.card-3 { --iso-color: var(--accent-orange); animation: swing-1 3.8s infinite ease-in-out; animation-delay: -2s; }
.card-4 { --iso-color: var(--secondary); animation: swing-1 4.2s infinite ease-in-out; animation-delay: -3s; }

.iso-card:hover {
  background: rgba(255, 255, 255, 0.9);
  box-shadow: 0 32px 64px rgba(0, 0, 0, 0.08), 0 0 40px var(--iso-color);
  border-color: var(--iso-color);
  z-index: 10;
}

.iso-card:hover .iso-content {
  transform: translateZ(20px);
}

.iso-icon {
  font-size: 3rem;
  color: var(--iso-color);
  margin-bottom: 15px;
}

.iso-content h3 {
  font-size: 1.4rem;
  margin: 0 0 10px 0;
  color: var(--text-light);
}

.iso-content p {
  font-size: 0.95rem;
  color: var(--text-muted);
  margin: 0;
  line-height: 1.5;
}

@keyframes swing-1 {
  0% { transform: translateZ(0px) rotateX(0deg) rotateY(0deg); }
  50% { transform: translateZ(15px) rotateX(3deg) rotateY(-3deg); }
  100% { transform: translateZ(0px) rotateX(0deg) rotateY(0deg); }
}

.team-grid {
  display: flex;
  gap: 30px;
  justify-content: center;
  flex-wrap: wrap;
}

.team-card {
  width: 250px;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-radius: 30px;
  padding: 30px 20px;
  text-align: center;
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
}

.team-card:hover {
  transform: translateY(-10px);
  border-color: rgba(0, 0, 0, 0.1);
  background: rgba(255, 255, 255, 0.9);
}

.team-avatar {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  margin: 0 auto 20px;
  padding: 3px;
}

.team-avatar-inner {
  width: 100%;
  height: 100%;
  background: #1e293b;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.5rem;
  color: #ffffff;
}

.team-card h3 {
  font-size: 1.3rem;
  margin-bottom: 5px;
  color: var(--text-light);
}

.team-card p {
  font-size: 0.9rem;
  color: var(--primary);
  font-weight: 600;
  margin-bottom: 15px;
}

.cta-box {
  background: linear-gradient(135deg, rgba(20, 114, 255, 0.1), rgba(236, 72, 153, 0.1));
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 40px;
  padding: 80px 40px;
  text-align: center;
  backdrop-filter: blur(20px);
  box-shadow: 0 0 80px rgba(236, 72, 153, 0.1);
  position: relative;
  overflow: hidden;
}

.cta-btn {
  display: inline-block;
  margin-top: 30px;
  background: linear-gradient(90deg, var(--primary), var(--secondary));
  color: #ffffff;
  padding: 18px 40px;
  border-radius: 999px;
  font-family: 'Fredoka', sans-serif;
  font-weight: 700;
  font-size: 1.2rem;
  text-decoration: none;
  box-shadow: 0 0 20px rgba(0, 240, 255, 0.4);
  transition: all 0.3s ease;
  position: relative;
  z-index: 2;
  border: 2px solid transparent;
}

.cta-btn:hover {
  transform: scale(1.05);
  box-shadow: 0 0 40px rgba(0, 240, 255, 0.6);
}

footer {
  text-align: center;
  padding: 40px 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  color: var(--text-muted);
  font-size: 0.95rem;
  margin-top: 60px;
}

.reveal {
  opacity: 0;
  transform: translateY(40px);
  transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
}

.reveal.active {
  opacity: 1;
  transform: translateY(0);
}

@media (max-width: 900px) {
  .hero h1 { font-size: 3.5rem; }
  .bento-grid { grid-template-columns: 1fr; }
  .bento-large, .bento-tall, .bento-small-1, .bento-small-2 {
    grid-column: span 1;
    grid-row: span 1;
  }
  .timeline::before, .timeline-progress { left: 30px; }
  .timeline-item {
    width: 100%;
    padding-left: 80px;
    padding-right: 20px;
    text-align: left !important;
  }
  .timeline-item:nth-child(odd), .timeline-item:nth-child(even) { left: 0; }
  .timeline-item:nth-child(odd) .timeline-dot, .timeline-item:nth-child(even) .timeline-dot {
    left: 20px;
    right: auto;
  }
  .iso-grid {
    grid-template-columns: 1fr;
    transform: rotateX(10deg);
    gap: 40px;
  }
  .iso-grid:hover {
    transform: rotateX(10deg) translateZ(10px);
  }
}
</style>

