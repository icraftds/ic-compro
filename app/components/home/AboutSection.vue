<template>
  <section id="about-section" class="about-wrapper relative w-full overflow-x-clip">
    <!-- Top Gradient Bridge: Transparent (from 3D scene) -> Ethereal Ice-Blue Mist (z-[2], behind 3D iCraft text z-[10]) -->
    <div class="gradient-bridge relative z-[2] w-full h-[180px] md:h-[280px] pointer-events-none"></div>

    <!-- Main Atmospheric Ice-Blue & Frosted Glass Surface -->
    <div class="about-surface relative w-full pb-28 md:pb-24">
      <!-- Background Sky/Mist Fill & Aurora Orbs at z-[2] (sits BEHIND the expanding 3D iCraft text at z-[10]!) -->
      <div class="about-bg-layer absolute inset-0 overflow-hidden pointer-events-none z-[2]">
        <div class="ambient-orb orb-cyan"></div>
        <div class="ambient-orb orb-azure"></div>
        <div class="ambient-orb orb-frost"></div>
        <div class="ambient-orb orb-bottom"></div>
      </div>

      <!-- ═══════════════════════════════════════════════════════════════════
           1. BLUEBIRD-INSPIRED HERO STAGE WITH ROTATING 3D CRYSTAL CENTERPIECE (z-20: sits IN FRONT OF the expanding 3D iCraft text!)
           ═══════════════════════════════════════════════════════════════════ -->
      <div class="hero-stage relative z-20 max-w-[1320px] mx-auto pl-12 pr-4 sm:px-6 md:px-10 pt-6 md:pt-14 pb-16 md:pb-20">
        <!-- Fallback Watermark only when visiting /about standalone route -->
        <div v-if="standalone" class="watermark-text select-none pointer-events-none" aria-hidden="true">
          iCraft
        </div>

        <!-- Centerpiece: Slowly Rotating 3D Multi-Faceted Crystal -->
        <div class="crystal-stage-wrapper pointer-events-none select-none">
          <!-- Back Glow Halo -->
          <div class="crystal-halo"></div>
          <div class="crystal-halo-inner"></div>

          <!-- 3D Scene Container -->
          <div class="crystal-scene">
            <div class="crystal-rig">
              <!-- Outer Floating Crystal Shards -->
              <div class="crystal-shard shard-1"></div>
              <div class="crystal-shard shard-2"></div>
              <div class="crystal-shard shard-3"></div>
              <div class="crystal-shard shard-4"></div>

              <!-- Inner Glowing Core -->
              <div class="crystal-core"></div>

              <!-- Upper Pyramid Facets (4 faces) -->
              <div class="crystal-face upper-face face-front"></div>
              <div class="crystal-face upper-face face-right"></div>
              <div class="crystal-face upper-face face-back"></div>
              <div class="crystal-face upper-face face-left"></div>

              <!-- Lower Inverted Pyramid Facets (4 faces) -->
              <div class="crystal-face lower-face face-front"></div>
              <div class="crystal-face lower-face face-right"></div>
              <div class="crystal-face lower-face face-back"></div>
              <div class="crystal-face lower-face face-left"></div>

              <!-- Equatorial Refractive Ring -->
              <div class="crystal-ring"></div>
            </div>
          </div>

          <!-- Dreamy Bottom Mist Blur (Blends base of crystal into glass cards) -->
          <div class="crystal-mist-fade"></div>
        </div>

        <!-- Left Editorial Headline & Pill CTAs + Right Floating Avatar Pill -->
        <div class="relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mt-[240px] md:mt-[310px] mb-10">
          <!-- Left Column: Editorial Headline & Dual Pill Buttons -->
          <div class="lg:col-span-6">
            <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-tag mb-4">
              <span class="w-2 h-2 rounded-full bg-[#00d2ff] animate-pulse"></span>
              <span class="text-xs font-semibold tracking-wider uppercase text-slate-700">Digital Crafters Studio</span>
            </div>
            <h2 class="hero-editorial-title text-4xl sm:text-5xl md:text-[3.6rem] leading-[1.08] tracking-tight text-slate-900 mb-4">
              Innovation
              <span class="block font-light text-slate-600/90 pl-4 md:pl-8">
                <em class="font-serif not-italic text-[#1472FF]/80">&amp;</em> architecture
              </span>
            </h2>
            <p class="text-slate-600 text-sm md:text-base max-w-[380px] leading-relaxed mb-7">
              Kami berada di garis depan dalam menyatukan rekayasa perangkat lunak modern, estetika 3D interaktif, dan infrastruktur cloud berkecepatan tinggi.
            </p>

            <!-- Dual Pill CTA Buttons (Cobalt Pill with Circle Arrow + Frosted White Pill) -->
            <div class="flex flex-wrap items-center gap-3.5">
              <NuxtLink to="/portfolio" class="btn-cobalt-pill group">
                <span>Our Solutions</span>
                <span class="btn-cobalt-circle group-hover:translate-x-0.5">
                  <i class="fa-solid fa-chevron-right text-xs"></i>
                </span>
              </NuxtLink>
              <button type="button" class="btn-frost-pill" @click="$emit('open-contact')">
                Contact us
              </button>
            </div>
          </div>

          <!-- Right Column: Floating Glass Avatar Stack Pill -->
          <div class="lg:col-span-6 flex lg:justify-end items-end">
            <div class="avatar-glass-pill">
              <div class="flex -space-x-2.5">
                <div class="avatar-circle bg-gradient-to-br from-sky-400 to-blue-600">I</div>
                <div class="avatar-circle bg-gradient-to-br from-cyan-400 to-teal-600">A</div>
                <div class="avatar-circle bg-gradient-to-br from-indigo-400 to-blue-700">R</div>
                <div class="avatar-circle bg-gradient-to-br from-blue-500 to-sky-300">S</div>
              </div>
              <div class="text-sm text-slate-700 pl-3 pr-2">
                <span class="text-slate-500 font-medium">Active partners</span>
                <strong class="ml-1.5 text-slate-900 font-bold">+150</strong>
              </div>
            </div>
          </div>
        </div>

        <!-- Bottom Trio of Anti-Mainstream Glass & Cutout Cards Overlapping Crystal Base -->
        <div class="relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <!-- Card 1 (Left): Pure Frosted Translucent Glass Card with 3D Shield Emblem -->
          <div class="lg:col-span-5 glass-bento-card p-6 md:p-7 group">
            <button type="button" class="corner-arrow-btn" aria-label="Explore Security" @click="$emit('open-contact')">
              <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
            </button>
            <div class="flex items-center gap-5">
              <!-- 3D Glass Shield / Lock Visual -->
              <div class="glass-emblem-3d shrink-0">
                <div class="emblem-inner">
                  <i class="fa-solid fa-shield-halved text-2xl text-white drop-shadow"></i>
                </div>
                <div class="emblem-ring"></div>
              </div>
              <div>
                <span class="inline-block px-3 py-1 rounded-full text-[11px] font-semibold bg-white/45 text-slate-700 border border-white/60 mb-2.5">
                  Perfect Reliability
                </span>
                <h3 class="text-xl md:text-2xl font-bold text-slate-900 leading-snug">
                  Arsitektur cloud dengan proteksi total
                </h3>
              </div>
            </div>
          </div>

          <!-- Card 2 (Center): Anti-Mainstream Stepped Pedestal Cutout Card with 3D Orb -->
          <div class="lg:col-span-3 stepped-cutout-wrapper">
            <!-- Top-Left Raised Pedestal Tab -->
            <div class="stepped-pedestal-tab">
              <div class="orb-3d-sphere">
                <div class="orb-swirl"></div>
              </div>
              <!-- Concave Fillet Curve connecting tab to main body -->
              <svg class="pedestal-fillet" viewBox="0 0 32 32" fill="none">
                <path d="M0 0 C0 18 14 32 32 32 L0 32 Z" fill="rgba(255, 255, 255, 0.9)" />
              </svg>
            </div>

            <!-- Floating Arrow Button in the Cutout Notch -->
            <NuxtLink to="/pricing" class="stepped-notch-arrow" title="Lihat Hosting">
              <i class="fa-solid fa-arrow-right -rotate-45 text-xs"></i>
            </NuxtLink>

            <!-- Main Card Body -->
            <div class="stepped-card-body">
              <h3 class="text-lg md:text-xl font-bold text-slate-900 leading-tight mb-2">
                Integrated Cloud &amp; DevOps
              </h3>
              <p class="text-xs md:text-sm text-slate-500 leading-relaxed">
                Otomatisasi deployment instan dan pengelolaan server skala penuh untuk proyek Anda.
              </p>
            </div>
          </div>

          <!-- Card 3 (Right): Frosted Glass Big Stat Card -->
          <div class="lg:col-span-4 glass-bento-card p-6 md:p-7 flex flex-col justify-between min-h-[190px]">
            <div class="flex justify-between items-start">
              <div class="text-5xl md:text-6xl font-light tracking-tight text-slate-900 font-display">
                99.9<span class="text-3xl md:text-4xl text-[#1472FF]">%</span>
              </div>
              <button type="button" class="corner-arrow-btn static-pos" aria-label="Stats" @click="$emit('open-contact')">
                <i class="fa-solid fa-arrow-right -rotate-45 text-xs"></i>
              </button>
            </div>
            <p class="text-xs md:text-sm text-slate-600 leading-relaxed mt-4 max-w-[260px]">
              Bergabunglah bersama klien kami dalam mendefinisikan ulang masa depan produk digital berkecepatan tinggi.
            </p>
          </div>
        </div>
      </div>

      <!-- ═══════════════════════════════════════════════════════════════════
           2. VISI & MISI — ASYMMETRIC NOTCHED GLASS BENTO
           ═══════════════════════════════════════════════════════════════════ -->
      <div class="max-w-[1320px] mx-auto px-5 md:px-10 py-14 relative z-20">
        <div class="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span class="glass-tag px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#1472FF]">
              Our DNA &amp; Direction
            </span>
            <h3 class="text-3xl md:text-4xl font-bold text-slate-900 mt-3 tracking-tight">
              Visi &amp; <span class="text-gradient-blue">Misi Ekosistem</span>
            </h3>
          </div>
          <p class="text-slate-600 text-sm md:text-base max-w-[440px]">
            Dirancang dengan presisi tinggi, memadukan transparansi kaca berlapis dengan performa perangkat lunak tanpa kompromi.
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-7">
          <!-- Visi Card: Anti-Mainstream Top-Right Cutout Shape -->
          <div class="lg:col-span-6 notched-glass-card p-8 md:p-10 relative group">
            <div class="notched-corner-badge">
              <i class="fa-solid fa-eye text-[#1472FF]"></i>
            </div>
            <span class="text-xs font-bold uppercase tracking-widest text-[#1472FF]/80 block mb-2">
              01 / VISION STATEMENT
            </span>
            <h4 class="text-2xl md:text-3xl font-bold text-slate-900 mb-4 leading-snug">
              Katalisator Transformasi Digital Masa Depan
            </h4>
            <p class="text-slate-600 leading-relaxed mb-6 text-sm md:text-base">
              Menjadi studio teknologi terdepan di Asia Tenggara yang menjembatani imajinasi visual 3D dengan arsitektur perangkat lunak skala enterprise—menciptakan produk yang tidak hanya cepat, tetapi juga tak terlupakan.
            </p>
            <div class="flex flex-wrap gap-2.5 pt-2">
              <span class="glass-chip">Silicon Valley Standard</span>
              <span class="glass-chip">Zero-Latency UI</span>
              <span class="glass-chip">Cloud Native</span>
            </div>
          </div>

          <!-- Misi Card: Frosted Multi-Layer Stack -->
          <div class="lg:col-span-6 glass-bento-card p-8 md:p-10">
            <div class="flex items-center justify-between mb-6">
              <div>
                <span class="text-xs font-bold uppercase tracking-widest text-[#1472FF]/80 block mb-1">
                  02 / CORE MISSIONS
                </span>
                <h4 class="text-2xl font-bold text-slate-900">Empat Pilar Eksekusi</h4>
              </div>
              <div class="w-11 h-11 rounded-2xl bg-white/60 border border-white flex items-center justify-center text-[#1472FF] shadow-sm">
                <i class="fa-solid fa-compass-drafting text-lg"></i>
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div
                v-for="(misi, idx) in missions"
                :key="idx"
                class="inner-frost-tile p-4 rounded-2xl transition-all duration-300 hover:-translate-y-1"
              >
                <div class="flex items-center gap-2.5 mb-2">
                  <span class="w-6 h-6 rounded-full bg-[#1472FF]/15 text-[#1472FF] text-xs font-bold flex items-center justify-center">
                    {{ idx + 1 }}
                  </span>
                  <h5 class="font-bold text-slate-800 text-sm">{{ misi.title }}</h5>
                </div>
                <p class="text-xs text-slate-600 leading-relaxed">{{ misi.desc }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ═══════════════════════════════════════════════════════════════════
           3. CORE STRENGTHS & JOURNEY — FLOATING GLASS CAPSULES
           ═══════════════════════════════════════════════════════════════════ -->
      <div class="max-w-[1320px] mx-auto px-5 md:px-10 py-12 relative z-20">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="(item, idx) in strengths"
            :key="item.title"
            class="strength-glass-card p-6 md:p-7 flex flex-col justify-between"
            :class="{ 'lg:translate-y-6': idx % 2 === 1 }"
          >
            <div>
              <div class="flex items-center justify-between mb-6">
                <div class="w-12 h-12 rounded-2xl glass-icon-orb flex items-center justify-center text-white text-lg">
                  <i :class="item.icon"></i>
                </div>
                <span class="text-xs font-bold text-slate-400 tracking-widest">0{{ idx + 1 }}</span>
              </div>
              <h4 class="text-lg font-bold text-slate-900 mb-2">{{ item.title }}</h4>
              <p class="text-xs md:text-sm text-slate-600 leading-relaxed">{{ item.desc }}</p>
            </div>
            <div class="mt-6 pt-4 border-t border-white/50 flex items-center justify-between text-xs font-semibold text-[#1472FF]">
              <span>{{ item.tag }}</span>
              <i class="fa-solid fa-arrow-right -rotate-45"></i>
            </div>
          </div>
        </div>
      </div>

      <!-- ═══════════════════════════════════════════════════════════════════
           4. MEET THE CRAFTERS — ASYMMETRIC GLASS PORTRAIT CARDS
           ═══════════════════════════════════════════════════════════════════ -->
      <div class="max-w-[1320px] mx-auto px-5 md:px-10 pt-16 pb-12 relative z-20">
        <div class="text-center max-w-[620px] mx-auto mb-12">
          <span class="glass-tag px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#1472FF]">
            The Minds Behind iCraft
          </span>
          <h3 class="text-3xl md:text-4xl font-bold text-slate-900 mt-3 mb-3 tracking-tight">
            Tim Arsitek <span class="text-gradient-blue">&amp; Kreator</span>
          </h3>
          <p class="text-slate-600 text-sm md:text-base">
            Kombinasi engineer sistem, desainer produk interaktif, dan spesialis cloud.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-7">
          <div
            v-for="member in team"
            :key="member.name"
            class="crafter-glass-card p-7 relative overflow-hidden group"
          >
            <div class="flex items-center gap-4 mb-5">
              <div class="w-14 h-14 rounded-2xl glass-icon-orb flex items-center justify-center text-white font-bold text-xl shrink-0">
                {{ member.initial }}
              </div>
              <div>
                <h4 class="text-lg font-bold text-slate-900">{{ member.name }}</h4>
                <span class="text-xs font-semibold text-[#1472FF]">{{ member.role }}</span>
              </div>
            </div>
            <p class="text-xs md:text-sm text-slate-600 leading-relaxed mb-5">
              {{ member.bio }}
            </p>
            <div class="flex flex-wrap gap-1.5">
              <span v-for="skill in member.skills" :key="skill" class="glass-chip text-[11px]">
                {{ skill }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- ═══════════════════════════════════════════════════════════════════
           5. BOTTOM GLASS CTA BANNER
           ═══════════════════════════════════════════════════════════════════ -->
      <div class="max-w-[1320px] mx-auto px-5 md:px-10 pt-10 pb-16 relative z-20">
        <div class="cta-glass-banner p-8 md:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div class="max-w-[580px] text-center lg:text-left">
            <span class="inline-block px-3.5 py-1 rounded-full text-xs font-bold bg-white/60 text-[#1472FF] mb-3">
              READY TO COLLABORATE?
            </span>
            <h3 class="text-2xl md:text-4xl font-bold text-slate-900 leading-tight mb-3">
              Wujudkan Visi Digital Anda Bersama iCraft
            </h3>
            <p class="text-slate-600 text-sm md:text-base">
              Mulai dari deployment tugas akhir hingga arsitektur cloud skala perusahaan, tim kami siap membantu Anda.
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-4 shrink-0">
            <button type="button" class="btn-cobalt-pill" @click="$emit('open-contact')">
              <span>Mulai Diskusi</span>
              <span class="btn-cobalt-circle">
                <i class="fa-solid fa-paper-plane text-xs"></i>
              </span>
            </button>
            <NuxtLink to="/pricing" class="btn-frost-pill">
              Lihat Paket Hosting
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{
  standalone?: boolean
}>()

defineEmits<{
  (e: 'open-contact'): void
}>()

const missions = [
  {
    title: 'Engineering Excellence',
    desc: 'Membangun kode yang bersih, modular, dan siap berkembang dengan standar industri global.'
  },
  {
    title: 'Immersive Glass & 3D UI',
    desc: 'Merancang antarmuka interaktif yang memukau secara visual namun tetap ringan di semua perangkat.'
  },
  {
    title: 'Zero-Hassle Cloud',
    desc: 'Menyederhanakan proses deployment aplikasi mahasiswa, startup, dan korporasi tanpa downtime.'
  },
  {
    title: 'Security By Design',
    desc: 'Mengintegrasikan proteksi berlapis dan enkripsi modern pada setiap lini infrastruktur.'
  }
]

const strengths = [
  {
    icon: 'fa-solid fa-bolt',
    title: 'Ultra-Low Latency',
    desc: 'Optimasi aset dan arsitektur server modern yang memastikan waktu muat halaman dalam hitungan milidetik.',
    tag: 'Performance'
  },
  {
    icon: 'fa-solid fa-cubes',
    title: 'Modular Architecture',
    desc: 'Struktur microservices dan komponen terisolasi yang mudah diperluas seiring pertumbuhan bisnis Anda.',
    tag: 'Scalability'
  },
  {
    icon: 'fa-solid fa-wand-magic-sparkles',
    title: 'Avant-Garde Design',
    desc: 'Eksplorasi bentuk kaca asimetris, tipografi editorial, dan visual 3D yang membedakan brand Anda.',
    tag: 'Aesthetics'
  },
  {
    icon: 'fa-solid fa-headset',
    title: 'Dedicated Support',
    desc: 'Pendampingan teknis langsung dari engineer berpengalaman hingga aplikasi berjalan 100% lancar.',
    tag: 'Reliability'
  }
]

const team = [
  {
    initial: 'I',
    name: 'Irsyaad',
    role: 'Founder & Lead Architect',
    bio: 'Berfokus pada arsitektur sistem terdistribusi, interaksi web 3D, dan pengembangan platform berkinerja tinggi.',
    skills: ['Nuxt / Vue', 'Cloud Infra', '3D WebGL/CSS']
  },
  {
    initial: 'R',
    name: 'Raka Pratama',
    role: 'Creative UI/UX Director',
    bio: 'Menerjemahkan kompleksitas produk teknologi menjadi antarmuka glassmorphism yang intuitif dan elegan.',
    skills: ['Design Systems', 'Motion UI', 'Interactive 3D']
  },
  {
    initial: 'D',
    name: 'Dimas Arya',
    role: 'DevOps & Security Lead',
    bio: 'Memastikan setiap server, database, dan pipeline CI/CD berjalan dengan uptime 99.9% serta keamanan berlapis.',
    skills: ['Docker / Linux', 'Nginx', 'Zero-Downtime']
  }
]
</script>

<style scoped>
/* Top Gradient Bridge from 3D Isometric World to Ice-Blue Mist */
.gradient-bridge {
  background: linear-gradient(
    180deg,
    rgba(244, 244, 246, 0) 0%,
    rgba(218, 233, 248, 0.55) 45%,
    #d2e4f6 100%
  );
}

/* Main Atmospheric Surface inspired by Bluebird reference (at z-[2], behind 3D iCraft text z-[10]) */
.about-bg-layer {
  background: linear-gradient(
    180deg,
    #d2e4f6 0%,
    #deebf8 28%,
    #e8f1fa 65%,
    #f2f7fc 100%
  );
}

/* Ambient Diffused Blurry Aurora Orbs */
.ambient-orb {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  z-index: 1;
}

.orb-cyan {
  width: 680px;
  height: 680px;
  top: 60px;
  left: 50%;
  transform: translateX(-50%);
  background: radial-gradient(circle, rgba(0, 210, 255, 0.28) 0%, rgba(20, 114, 255, 0.12) 45%, transparent 70%);
}

.orb-azure {
  width: 600px;
  height: 600px;
  top: 280px;
  left: -180px;
  background: radial-gradient(circle, rgba(20, 114, 255, 0.18) 0%, transparent 70%);
}

.orb-frost {
  width: 650px;
  height: 650px;
  top: 180px;
  right: -200px;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.75) 0%, transparent 70%);
}

.orb-bottom {
  width: 800px;
  height: 800px;
  bottom: 0;
  left: 25%;
  background: radial-gradient(circle, rgba(56, 189, 248, 0.16) 0%, transparent 70%);
}

/* Giant Watermark Editorial Text ("ICRAFT") */
.watermark-text {
  position: absolute;
  top: 30px;
  left: 50%;
  transform: translateX(-50%);
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(5.5rem, 19vw, 17.5rem);
  font-weight: 400;
  letter-spacing: 0.08em;
  line-height: 0.85;
  color: rgba(255, 255, 255, 0.85);
  white-space: nowrap;
  z-index: 2;
  -webkit-mask-image: linear-gradient(180deg, rgba(0, 0, 0, 0.95) 0%, rgba(0, 0, 0, 0.35) 65%, transparent 100%);
  mask-image: linear-gradient(180deg, rgba(0, 0, 0, 0.95) 0%, rgba(0, 0, 0, 0.35) 65%, transparent 100%);
}

/* ═══════════════════════════════════════════════════════════════════
   CENTERPIECE: SLOWLY ROTATING 3D CRYSTAL (100% GPU-COMPOSITED, ZERO BLUR/CLIP-PATH LAG)
   ═══════════════════════════════════════════════════════════════════ */
.crystal-stage-wrapper {
  position: absolute;
  top: 20px;
  left: 50%;
  transform: translate3d(-50%, 0, 0);
  width: 460px;
  height: 520px;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 8;
  contain: layout style;
}

/* Pre-baked soft radial gradients instead of expensive CSS filter: blur() */
.crystal-halo {
  position: absolute;
  width: 460px;
  height: 460px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(0, 225, 255, 0.38) 0%,
    rgba(20, 114, 255, 0.18) 38%,
    rgba(210, 228, 246, 0) 70%
  );
}

.crystal-halo-inner {
  position: absolute;
  width: 280px;
  height: 360px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(255, 255, 255, 0.85) 0%,
    rgba(56, 189, 248, 0.35) 45%,
    rgba(210, 228, 246, 0) 72%
  );
}

.crystal-scene {
  width: 260px;
  height: 360px;
  perspective: 1000px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.crystal-rig {
  position: relative;
  width: 150px;
  height: 260px;
  transform-style: preserve-3d;
  will-change: transform;
  animation: crystalSlowOrbit 24s linear infinite;
}

@keyframes crystalSlowOrbit {
  0% {
    transform: translate3d(0, 0, 0) rotateX(-10deg) rotateY(0deg) rotateZ(3deg);
  }
  50% {
    transform: translate3d(0, -14px, 0) rotateX(8deg) rotateY(180deg) rotateZ(-3deg);
  }
  100% {
    transform: translate3d(0, 0, 0) rotateX(-10deg) rotateY(360deg) rotateZ(3deg);
  }
}

.crystal-core {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 96px;
  height: 164px;
  transform: translate3d(-50%, -50%, 0);
  border-radius: 48px;
  background: radial-gradient(
    circle,
    #ffffff 0%,
    rgba(56, 189, 248, 0.85) 42%,
    rgba(20, 114, 255, 0.45) 72%,
    transparent 100%
  );
}

/* Native GPU Quad Diamond Facets — No backdrop-filter or clip-path inside preserve-3d! */
.crystal-face {
  position: absolute;
  left: 50%;
  width: 116px;
  height: 116px;
  margin-left: -58px;
  border-radius: 14px;
  border: 1.5px solid rgba(255, 255, 255, 0.88);
  box-shadow: inset 0 0 22px rgba(255, 255, 255, 0.65);
  backface-visibility: visible;
}

/* Upper Crown Diamond Facets */
.upper-face {
  top: 18px;
}

.upper-face.face-front {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.92) 0%, rgba(56, 189, 248, 0.55) 52%, rgba(20, 114, 255, 0.68) 100%);
  transform: rotateY(0deg) translateZ(52px) rotateX(28deg) rotateZ(45deg);
}

.upper-face.face-right {
  background: linear-gradient(135deg, rgba(224, 242, 254, 0.85) 0%, rgba(14, 165, 233, 0.58) 55%, rgba(29, 78, 216, 0.72) 100%);
  transform: rotateY(90deg) translateZ(52px) rotateX(28deg) rotateZ(45deg);
}

.upper-face.face-back {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.8) 0%, rgba(59, 130, 246, 0.52) 55%, rgba(30, 64, 175, 0.7) 100%);
  transform: rotateY(180deg) translateZ(52px) rotateX(28deg) rotateZ(45deg);
}

.upper-face.face-left {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(125, 211, 252, 0.62) 50%, rgba(37, 99, 235, 0.58) 100%);
  transform: rotateY(-90deg) translateZ(52px) rotateX(28deg) rotateZ(45deg);
}

/* Lower Pavilion Diamond Facets */
.lower-face {
  top: 112px;
}

.lower-face.face-front {
  background: linear-gradient(315deg, rgba(15, 23, 42, 0.42) 0%, rgba(20, 114, 255, 0.65) 55%, rgba(186, 230, 253, 0.82) 100%);
  transform: rotateY(45deg) translateZ(52px) rotateX(-28deg) rotateZ(45deg);
}

.lower-face.face-right {
  background: linear-gradient(315deg, rgba(30, 58, 138, 0.5) 0%, rgba(2, 132, 199, 0.62) 55%, rgba(224, 242, 254, 0.78) 100%);
  transform: rotateY(135deg) translateZ(52px) rotateX(-28deg) rotateZ(45deg);
}

.lower-face.face-back {
  background: linear-gradient(315deg, rgba(30, 64, 175, 0.55) 0%, rgba(37, 99, 235, 0.58) 60%, rgba(191, 219, 254, 0.8) 100%);
  transform: rotateY(225deg) translateZ(52px) rotateX(-28deg) rotateZ(45deg);
}

.lower-face.face-left {
  background: linear-gradient(315deg, rgba(29, 78, 216, 0.48) 0%, rgba(56, 189, 248, 0.6) 55%, rgba(255, 255, 255, 0.88) 100%);
  transform: rotateY(315deg) translateZ(52px) rotateX(-28deg) rotateZ(45deg);
}

/* Equatorial Refractive Ring */
.crystal-ring {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 220px;
  height: 220px;
  border-radius: 50%;
  border: 1.5px solid rgba(255, 255, 255, 0.75);
  transform: translate3d(-50%, -50%, 0) rotateX(76deg);
}

/* Floating Satellite Crystal Shards (Pure rotated diamond quads, no clip-path) */
.crystal-shard {
  position: absolute;
  width: 24px;
  height: 24px;
  border-radius: 4px;
  border: 1px solid rgba(255, 255, 255, 0.9);
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(56, 189, 248, 0.7));
}

.shard-1 {
  top: 18px;
  left: -48px;
  transform: translateZ(55px) rotateZ(45deg) scaleY(1.4);
}

.shard-2 {
  top: 46px;
  right: -52px;
  width: 20px;
  height: 20px;
  transform: translateZ(-45px) rotateZ(45deg) scaleY(1.4);
}

.shard-3 {
  bottom: 42px;
  left: -40px;
  width: 18px;
  height: 18px;
  transform: translateZ(-60px) rotateZ(45deg) scaleY(1.4);
}

.shard-4 {
  bottom: 26px;
  right: -46px;
  transform: translateZ(65px) rotateZ(45deg) scaleY(1.4);
}

/* Soft Bottom Mist Fade over Crystal Base (Pure radial-gradient, zero filter:blur!) */
.crystal-mist-fade {
  position: absolute;
  bottom: -40px;
  left: 50%;
  transform: translate3d(-50%, 0, 0);
  width: 540px;
  height: 210px;
  background: radial-gradient(
    ellipse at center,
    rgba(214, 232, 248, 0.96) 0%,
    rgba(214, 232, 248, 0.75) 38%,
    rgba(214, 232, 248, 0) 75%
  );
  z-index: 12;
}

/* ═══════════════════════════════════════════════════════════════════
   ANTI-MAINSTREAM GLASS & CUTOUT CARD STYLES (GPU-OPTIMIZED, ZERO BACKDROP-BLUR OVER ANIMATION)
   ═══════════════════════════════════════════════════════════════════ */
.glass-tag {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.78), rgba(240, 248, 255, 0.58));
  border: 1px solid rgba(255, 255, 255, 0.9);
}

/* Cobalt Pill CTA Button with White Inner Circle Arrow */
.btn-cobalt-pill {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  padding: 8px 8px 8px 24px;
  border-radius: 999px;
  background: linear-gradient(135deg, #0072ff 0%, #0051d5 100%);
  color: #ffffff;
  font-weight: 600;
  font-size: 0.92rem;
  box-shadow:
    0 12px 28px rgba(0, 102, 255, 0.32),
    inset 0 1px 1px rgba(255, 255, 255, 0.4);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  text-decoration: none;
  border: none;
  cursor: pointer;
}

.btn-cobalt-pill:hover {
  transform: translateY(-2px);
  box-shadow: 0 16px 34px rgba(0, 102, 255, 0.42);
}

.btn-cobalt-circle {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: #ffffff;
  color: #0066ff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.25s ease;
}

/* Frosted White Pill Button */
.btn-frost-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 13px 26px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.88);
  border: 1px solid rgba(255, 255, 255, 0.98);
  color: #1e293b;
  font-weight: 600;
  font-size: 0.92rem;
  box-shadow: 0 10px 25px rgba(15, 23, 42, 0.06);
  transition: transform 0.25s ease, background 0.25s ease, box-shadow 0.25s ease;
  text-decoration: none;
  cursor: pointer;
}

.btn-frost-pill:hover {
  background: #ffffff;
  transform: translateY(-2px);
  box-shadow: 0 14px 30px rgba(20, 114, 255, 0.14);
}

/* Floating Avatar Stack Glass Pill */
.avatar-glass-pill {
  display: inline-flex;
  align-items: center;
  padding: 6px 16px 6px 8px;
  border-radius: 999px;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.72), rgba(235, 245, 255, 0.52));
  border: 1px solid rgba(255, 255, 255, 0.88);
  box-shadow: 0 12px 32px rgba(15, 40, 80, 0.07);
}

.avatar-circle {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 2px solid rgba(255, 255, 255, 0.95);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  font-weight: 700;
  font-size: 0.8rem;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
}

/* Primary Translucent Frosted Glass Card */
.glass-bento-card {
  position: relative;
  border-radius: 28px;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.68) 0%,
    rgba(228, 241, 254, 0.46) 100%
  );
  border: 1px solid rgba(255, 255, 255, 0.86);
  box-shadow:
    0 20px 44px rgba(15, 45, 90, 0.07),
    inset 0 1px 2px rgba(255, 255, 255, 0.92);
  transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
}

.glass-bento-card:hover {
  transform: translateY(-4px);
  border-color: rgba(255, 255, 255, 0.98);
  box-shadow:
    0 28px 54px rgba(20, 114, 255, 0.12),
    inset 0 1px 2px rgba(255, 255, 255, 0.98);
}

.corner-arrow-btn {
  position: absolute;
  top: 18px;
  right: 18px;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.65);
  border: 1px solid rgba(255, 255, 255, 0.9);
  color: #1e293b;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.25s ease, background 0.25s ease, color 0.25s ease;
}

.corner-arrow-btn.static-pos {
  position: static;
}

.corner-arrow-btn:hover {
  background: #ffffff;
  color: #1472FF;
  transform: scale(1.08);
}

/* 3D Glass Shield Emblem in Card 1 */
.glass-emblem-3d {
  position: relative;
  width: 84px;
  height: 98px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.emblem-inner {
  width: 72px;
  height: 86px;
  border-radius: 22px 22px 34px 34px;
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.85) 0%, rgba(56, 189, 248, 0.55) 55%, rgba(29, 78, 216, 0.72) 100%);
  border: 1.5px solid rgba(255, 255, 255, 0.95);
  box-shadow:
    0 14px 28px rgba(20, 114, 255, 0.2),
    inset 0 2px 6px rgba(255, 255, 255, 0.95);
  display: flex;
  align-items: center;
  justify-content: center;
}

.emblem-ring {
  position: absolute;
  inset: 0;
  border-radius: 26px 26px 38px 38px;
  border: 1px dashed rgba(255, 255, 255, 0.75);
  pointer-events: none;
}

/* Center Card: Anti-Mainstream Stepped Pedestal Cutout Shape (like "Integrated AI Agent" in Bluebird) */
.stepped-cutout-wrapper {
  position: relative;
  padding-top: 56px;
  transition: transform 0.3s ease;
}

.stepped-cutout-wrapper:hover {
  transform: translateY(-5px);
}

.stepped-pedestal-tab {
  position: absolute;
  top: 0;
  left: 0;
  width: 118px;
  height: 57px;
  background: rgba(255, 255, 255, 0.9);
  border-top: 1px solid rgba(255, 255, 255, 0.98);
  border-left: 1px solid rgba(255, 255, 255, 0.98);
  border-radius: 28px 28px 0 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 3;
}

.pedestal-fillet {
  position: absolute;
  bottom: 0;
  right: -31px;
  width: 32px;
  height: 32px;
  pointer-events: none;
}

.orb-3d-sphere {
  width: 52px;
  height: 52px;
  margin-top: 22px;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, #7dd3fc 0%, #0284c7 45%, #1e3a8a 90%);
  box-shadow:
    0 10px 24px rgba(2, 132, 199, 0.38),
    inset 0 3px 8px rgba(255, 255, 255, 0.85);
  position: relative;
  overflow: hidden;
}

.orb-swirl {
  position: absolute;
  inset: 4px;
  border-radius: 50%;
  border: 2px solid rgba(255, 255, 255, 0.55);
  border-bottom-color: transparent;
  transform: rotate(-25deg);
}

.stepped-notch-arrow {
  position: absolute;
  top: 12px;
  right: 10px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.78);
  border: 1px solid rgba(255, 255, 255, 0.95);
  color: #0f172a;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.25s ease, background 0.25s ease, color 0.25s ease;
  text-decoration: none;
}

.stepped-notch-arrow:hover {
  background: #1472FF;
  color: #ffffff;
}

.stepped-card-body {
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.9) 0%, rgba(244, 249, 255, 0.82) 100%);
  border: 1px solid rgba(255, 255, 255, 0.96);
  border-radius: 0 28px 28px 28px;
  padding: 36px 24px 26px 24px;
  box-shadow: 0 20px 44px rgba(15, 45, 90, 0.08);
  min-height: 190px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
}

/* Anti-Mainstream Notched Corner Card for Visi */
.notched-glass-card {
  border-radius: 32px 68px 32px 32px;
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.76) 0%, rgba(232, 243, 254, 0.52) 100%);
  border: 1px solid rgba(255, 255, 255, 0.92);
  box-shadow:
    0 20px 44px rgba(15, 45, 90, 0.06),
    inset 0 1px 2px rgba(255, 255, 255, 0.95);
}

.notched-corner-badge {
  position: absolute;
  top: 18px;
  right: 18px;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid rgba(255, 255, 255, 1);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 20px rgba(20, 114, 255, 0.14);
}

.inner-frost-tile {
  background: rgba(255, 255, 255, 0.65);
  border: 1px solid rgba(255, 255, 255, 0.88);
}

.glass-chip {
  padding: 5px 13px;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  color: #334155;
  background: rgba(255, 255, 255, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.9);
}

/* Strength Cards with Sculpted Asymmetric Corners */
.strength-glass-card {
  border-radius: 28px 12px 28px 28px;
  background: linear-gradient(155deg, rgba(255, 255, 255, 0.74) 0%, rgba(235, 245, 255, 0.5) 100%);
  border: 1px solid rgba(255, 255, 255, 0.9);
  box-shadow: 0 18px 38px rgba(15, 45, 90, 0.06);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.strength-glass-card:hover {
  transform: translateY(-6px);
  background: linear-gradient(155deg, rgba(255, 255, 255, 0.88) 0%, rgba(242, 249, 255, 0.68) 100%);
  box-shadow: 0 24px 48px rgba(20, 114, 255, 0.12);
}

.glass-icon-orb {
  background: linear-gradient(135deg, #38bdf8 0%, #1472FF 100%);
  box-shadow: 0 8px 20px rgba(20, 114, 255, 0.25), inset 0 1px 2px rgba(255, 255, 255, 0.7);
}

.crafter-glass-card {
  border-radius: 28px 28px 52px 28px;
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.76) 0%, rgba(235, 245, 255, 0.52) 100%);
  border: 1px solid rgba(255, 255, 255, 0.9);
  box-shadow: 0 18px 38px rgba(15, 45, 90, 0.06);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.crafter-glass-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 24px 50px rgba(20, 114, 255, 0.12);
}

.cta-glass-banner {
  border-radius: 36px;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.82) 0%, rgba(220, 238, 254, 0.65) 100%);
  border: 1px solid rgba(255, 255, 255, 0.95);
  box-shadow:
    0 24px 54px rgba(20, 114, 255, 0.09),
    inset 0 1px 2px rgba(255, 255, 255, 0.95);
}

.text-gradient-blue {
  background: linear-gradient(135deg, #1472FF 0%, #00b4d8 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

@media (max-width: 768px) {
  .crystal-stage-wrapper {
    width: 300px;
    height: 340px;
    top: 0px;
  }
  .crystal-halo {
    width: 320px;
    height: 320px;
  }
  .crystal-halo-inner {
    width: 210px;
    height: 260px;
  }
  .crystal-mist-fade {
    width: 340px;
    height: 160px;
    bottom: -24px;
  }
  .crystal-scene {
    transform: scale(0.72);
  }
}
</style>
