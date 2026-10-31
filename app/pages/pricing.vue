<template>
  <div class="pricing-page relative max-w-[1320px] mx-auto px-5 md:px-10 pt-[110px] pb-24 z-10">
    <!-- Giant Watermark Editorial Typography -->
    <div class="watermark-text select-none pointer-events-none" aria-hidden="true">
      HOSTING
    </div>

    <!-- Hero Header Row (Bluebird Editorial Layout) -->
    <div class="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 pt-6">
      <div class="lg:col-span-7">
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-tag mb-4">
          <span class="w-2 h-2 rounded-full bg-[#00d2ff] animate-pulse"></span>
          <span class="text-xs font-semibold tracking-wider uppercase text-slate-700">Cloud Deployment Service</span>
        </div>
        <h1 class="text-4xl sm:text-5xl md:text-[3.6rem] leading-[1.08] tracking-tight text-slate-900 mb-4 font-semibold">
          Hosting Web
          <span class="block font-light text-slate-600/95 pl-3 md:pl-8">
            <em class="font-serif not-italic text-[#1472FF]/85">&amp;</em> Tugas Skripsi
          </span>
        </h1>
        <p class="text-slate-600 text-sm md:text-base max-w-[520px] leading-relaxed">
          Solusi deployment website anti ribet buat mahasiswa &amp; tim. Fokus ke kodingan atau laporan sidang aja, urusan server, domain, &amp; online biar engineer kami yang handle.
        </p>
      </div>

      <!-- Right Floating Glass Trust Pill & Uptime Stat -->
      <div class="lg:col-span-5 flex flex-col lg:items-end justify-end gap-4">
        <div class="avatar-glass-pill">
          <div class="flex -space-x-2.5">
            <div class="avatar-circle bg-gradient-to-br from-sky-400 to-blue-600">M</div>
            <div class="avatar-circle bg-gradient-to-br from-cyan-400 to-teal-600">D</div>
            <div class="avatar-circle bg-gradient-to-br from-indigo-400 to-blue-700">A</div>
            <div class="avatar-circle bg-gradient-to-br from-blue-500 to-sky-300">K</div>
          </div>
          <div class="text-sm text-slate-700 pl-3 pr-2">
            <span class="text-slate-500 font-medium">Mahasiswa terbantu</span>
            <strong class="ml-1.5 text-slate-900 font-bold">+320</strong>
          </div>
        </div>

        <div class="flex items-center gap-3 text-xs font-semibold text-slate-600">
          <span class="glass-chip"><i class="fa-solid fa-bolt text-[#1472FF] mr-1"></i> Instant SSL</span>
          <span class="glass-chip"><i class="fa-solid fa-server text-[#1472FF] mr-1"></i> NVMe Cloud</span>
          <span class="glass-chip"><i class="fa-solid fa-headset text-[#1472FF] mr-1"></i> Full Support</span>
        </div>
      </div>
    </div>

    <!-- ═══════════════════════════════════════════════════════════════════
         ANTI-MAINSTREAM GLASS & STEPPED CUTOUT PRICING CARDS
         ═══════════════════════════════════════════════════════════════════ -->
    <div class="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch mb-20">
      <!-- PLAN 1: Paket Tugas Biasa (Sculpted Translucent Frosted Glass Card) -->
      <div class="lg:col-span-4 glass-pricing-card p-7 md:p-8 flex flex-col justify-between">
        <div>
          <div class="flex items-start justify-between gap-4 mb-6">
            <div class="glass-emblem-box">
              <i class="fa-solid fa-cloud-arrow-up text-xl text-white"></i>
            </div>
            <a :href="plans[0].ctaLink" class="corner-circle-btn" aria-label="Pilih Paket Basic">
              <i class="fa-solid fa-arrow-right -rotate-45 text-xs"></i>
            </a>
          </div>

          <span class="inline-block px-3 py-1 rounded-full text-[11px] font-semibold bg-white/50 text-slate-700 border border-white/75 mb-3">
            Starter Deployment
          </span>
          <h2 class="text-2xl font-bold text-slate-900 mb-2">{{ plans[0].title }}</h2>
          <p class="text-xs md:text-sm text-slate-600 leading-relaxed mb-6">
            {{ plans[0].description }}
          </p>

          <!-- Big Editorial Price -->
          <div class="price-glass-box p-4 rounded-2xl mb-6 flex items-baseline gap-1.5">
            <span class="text-xs font-bold uppercase tracking-wider text-[#1472FF]">Rp</span>
            <span class="text-4xl md:text-5xl font-light tracking-tight text-slate-900">{{ plans[0].price }}</span>
            <span class="text-xs text-slate-500 font-medium">/ project</span>
          </div>

          <ul class="space-y-3.5 mb-8">
            <li
              v-for="feat in plans[0].features"
              :key="feat.text"
              class="flex items-start gap-3 text-sm"
            >
              <span
                class="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-[10px]"
                :class="feat.included ? 'bg-[#1472FF]/15 text-[#1472FF]' : 'bg-slate-400/15 text-slate-400'"
              >
                <i :class="feat.included ? 'fa-solid fa-check' : 'fa-solid fa-xmark'"></i>
              </span>
              <span :class="feat.included ? 'text-slate-800 font-medium' : 'text-slate-400 line-through'">
                {{ feat.text }}
              </span>
            </li>
          </ul>
        </div>

        <a :href="plans[0].ctaLink" class="btn-frost-full">
          <span>{{ plans[0].ctaText }}</span>
          <i class="fa-solid fa-arrow-right text-xs"></i>
        </a>
      </div>

      <!-- PLAN 2 (POPULAR): Terima Beres Skripsi — Anti-Mainstream Stepped Pedestal Cutout Card -->
      <div class="lg:col-span-4 stepped-pricing-wrapper flex flex-col">
        <!-- Top-Left Raised Pedestal with 3D Glowing Orb -->
        <div class="stepped-pricing-tab">
          <div class="orb-3d-popular">
            <div class="orb-popular-ring"></div>
            <i class="fa-solid fa-crown text-white text-sm relative z-10"></i>
          </div>
          <!-- Smooth Concave Fillet Curve -->
          <svg class="pricing-fillet" viewBox="0 0 36 36" fill="none">
            <path d="M0 0 C0 20 16 36 36 36 L0 36 Z" fill="rgba(255, 255, 255, 0.86)" />
          </svg>
        </div>

        <!-- Floating Popular Pill in Top-Right Cutout Notch -->
        <div class="stepped-popular-notch">
          <span class="w-2 h-2 rounded-full bg-[#00d2ff] animate-ping"></span>
          <span>Paling Laris</span>
        </div>

        <!-- Main Stepped Card Body -->
        <div class="stepped-pricing-body flex-1 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between mb-2">
              <span class="text-[11px] font-bold uppercase tracking-widest text-[#1472FF]">
                Full Managed • Sidang Ready
              </span>
              <a
                :href="plans[1].ctaLink"
                target="_blank"
                rel="noopener noreferrer"
                class="corner-circle-btn static-btn"
                aria-label="Pesan Sekarang"
              >
                <i class="fa-solid fa-arrow-right -rotate-45 text-xs"></i>
              </a>
            </div>

            <h2 class="text-2xl md:text-[1.65rem] font-bold text-slate-900 mb-2">
              {{ plans[1].title }}
            </h2>
            <p class="text-xs md:text-sm text-slate-600 leading-relaxed mb-6">
              {{ plans[1].description }}
            </p>

            <!-- Highlighted Price Box -->
            <div class="popular-price-box p-4 rounded-2xl mb-6 flex items-baseline justify-between">
              <div class="flex items-baseline gap-1.5">
                <span class="text-xs font-bold uppercase tracking-wider text-[#1472FF]">Rp</span>
                <span class="text-5xl font-semibold tracking-tight text-slate-900">{{ plans[1].price }}</span>
                <span class="text-xs text-slate-500 font-medium">/ project</span>
              </div>
              <span class="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#1472FF]/10 text-[#1472FF]">
                TERIMA BERES
              </span>
            </div>

            <ul class="space-y-3.5 mb-6">
              <li
                v-for="feat in plans[1].features"
                :key="feat.text"
                class="flex items-start gap-3 text-sm"
              >
                <span class="w-5 h-5 rounded-full bg-[#1472FF] text-white flex items-center justify-center shrink-0 mt-0.5 text-[10px] shadow-sm">
                  <i class="fa-solid fa-check"></i>
                </span>
                <span class="text-slate-800 font-medium">{{ feat.text }}</span>
              </li>
            </ul>

            <div v-if="plans[1].note" class="note-glass p-3.5 rounded-2xl text-xs text-slate-600 mb-6">
              {{ plans[1].note }}
            </div>
          </div>

          <a
            :href="plans[1].ctaLink"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-cobalt-full group"
          >
            <span>{{ plans[1].ctaText }}</span>
            <span class="btn-cobalt-circle group-hover:translate-x-0.5">
              <i class="fa-solid fa-chevron-right text-xs"></i>
            </span>
          </a>
        </div>
      </div>

      <!-- PLAN 3: Tugas Kelompok (Tim) — Asymmetric Notched Corner Glass Card -->
      <div class="lg:col-span-4 notched-pricing-card p-7 md:p-8 flex flex-col justify-between">
        <div>
          <div class="flex items-start justify-between gap-4 mb-6">
            <div class="glass-emblem-box">
              <i class="fa-solid fa-microchip text-xl text-white"></i>
            </div>
            <a :href="plans[2].ctaLink" class="corner-circle-btn" aria-label="Pilih Paket Tim">
              <i class="fa-solid fa-arrow-right -rotate-45 text-xs"></i>
            </a>
          </div>

          <span class="inline-block px-3 py-1 rounded-full text-[11px] font-semibold bg-white/50 text-slate-700 border border-white/75 mb-3">
            High Spec • Team Project
          </span>
          <h2 class="text-2xl font-bold text-slate-900 mb-2">{{ plans[2].title }}</h2>
          <p class="text-xs md:text-sm text-slate-600 leading-relaxed mb-6">
            {{ plans[2].description }}
          </p>

          <!-- Big Editorial Price -->
          <div class="price-glass-box p-4 rounded-2xl mb-6 flex items-baseline gap-1.5">
            <span class="text-xs font-bold uppercase tracking-wider text-[#1472FF]">Rp</span>
            <span class="text-4xl md:text-5xl font-light tracking-tight text-slate-900">{{ plans[2].price }}</span>
            <span class="text-xs text-slate-500 font-medium">/ project</span>
          </div>

          <ul class="space-y-3.5 mb-8">
            <li
              v-for="feat in plans[2].features"
              :key="feat.text"
              class="flex items-start gap-3 text-sm"
            >
              <span class="w-5 h-5 rounded-full bg-[#1472FF]/15 text-[#1472FF] flex items-center justify-center shrink-0 mt-0.5 text-[10px]">
                <i class="fa-solid fa-check"></i>
              </span>
              <span class="text-slate-800 font-medium">{{ feat.text }}</span>
            </li>
          </ul>
        </div>

        <a :href="plans[2].ctaLink" class="btn-frost-full">
          <span>{{ plans[2].ctaText }}</span>
          <i class="fa-solid fa-arrow-right text-xs"></i>
        </a>
      </div>
    </div>

    <!-- ═══════════════════════════════════════════════════════════════════
         BOTTOM GLASS HIGHLIGHTS BENTO (GARANSI & WORKFLOW)
         ═══════════════════════════════════════════════════════════════════ -->
    <div class="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="glass-pricing-card p-6 flex items-center gap-4">
        <div class="w-12 h-12 rounded-2xl bg-white/65 border border-white flex items-center justify-center text-[#1472FF] text-lg shrink-0">
          <i class="fa-solid fa-wrench"></i>
        </div>
        <div>
          <h3 class="font-bold text-slate-900 text-sm md:text-base">Dibantu Fix Error Deploy</h3>
          <p class="text-xs text-slate-600 leading-relaxed mt-0.5">
            Database gagal konek atau path error di server? Kami perbaiki sampai jalan.
          </p>
        </div>
      </div>

      <div class="glass-pricing-card p-6 flex items-center gap-4">
        <div class="w-12 h-12 rounded-2xl bg-white/65 border border-white flex items-center justify-center text-[#1472FF] text-lg shrink-0">
          <i class="fa-solid fa-lock"></i>
        </div>
        <div>
          <h3 class="font-bold text-slate-900 text-sm md:text-base">Free Auto SSL (HTTPS)</h3>
          <p class="text-xs text-slate-600 leading-relaxed mt-0.5">
            Semua domain &amp; subdomain otomatis terproteksi sertifikat keamanan HTTPS.
          </p>
        </div>
      </div>

      <div class="glass-pricing-card p-6 flex items-center gap-4">
        <div class="w-12 h-12 rounded-2xl bg-white/65 border border-white flex items-center justify-center text-[#1472FF] text-lg shrink-0">
          <i class="fa-brands fa-whatsapp"></i>
        </div>
        <div>
          <h3 class="font-bold text-slate-900 text-sm md:text-base">Konsultasi Langsung</h3>
          <p class="text-xs text-slate-600 leading-relaxed mt-0.5">
            Pendampingan via chat personal hingga sesi presentasi / sidang selesai.
          </p>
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
  title: 'Jasa Hosting & Deployment — iCraft'
})

const plans = [
  {
    title: 'Paket Tugas Biasa',
    price: '100rb',
    description: 'Cocok buat ngetest online atau ngumpulin link buat tugas harian/mingguan.',
    popular: false,
    features: [
      { text: 'Shared Hosting Server', included: true },
      { text: 'Subdomain Gratis', included: true },
      { text: 'Tanpa perbaikan error coding', included: false },
      { text: 'Support standar (Non-prioritas)', included: false }
    ],
    note: '',
    ctaText: 'Pilih Paket Basic',
    ctaLink: 'https://wa.me/6285174264123?text=Halo%20iCraft,%20saya%20ingin%20pesan%20Paket%20Tugas%20Biasa%20(100rb)'
  },
  {
    title: 'Terima Beres (Skripsi)',
    price: '200rb',
    description: 'Aman buat presentasi sidang! Dibantu sampai aplikasi online 100% dan lancar jaya.',
    popular: true,
    features: [
      { text: 'Layanan Jasa Hosting s/d Jadi', included: true },
      { text: 'Domain Custom (.my.id / .biz.id)', included: true },
      { text: 'Error coding saat hosting dibenerin full', included: true },
      { text: 'Konsultasi & Support via PC s/d sidang', included: true }
    ],
    note: '*Domain selain .my.id / .biz.id akan dikenakan biaya tambahan sesuai harga domain di pasaran.',
    ctaText: 'Pesan Sekarang (PC)',
    ctaLink: 'https://wa.me/6285174264123?text=Halo%20iCraft,%20saya%20ingin%20pesan%20Paket%20Terima%20Beres%20Skripsi%20(200rb)'
  },
  {
    title: 'Tugas Kelompok (Tim)',
    price: '350rb',
    description: 'Buat tugas besar (Tubes) kelompok yang butuh resource server agak gede.',
    popular: false,
    features: [
      { text: 'Hosting Server Spesifikasi Tinggi', included: true },
      { text: 'Domain Custom (.my.id/.biz.id/.xyz)', included: true },
      { text: 'Optimasi Database & Source Code Backend', included: true },
      { text: 'Free Maintenance Server s/d Dapet Nilai', included: true }
    ],
    note: '',
    ctaText: 'Pilih Paket Tim',
    ctaLink: 'https://wa.me/6285174264123?text=Halo%20iCraft,%20saya%20ingin%20pesan%20Paket%20Tugas%20Kelompok%20(350rb)'
  }
]
</script>

<style scoped>
/* Giant Watermark Editorial Typography */
.watermark-text {
  position: absolute;
  top: 55px;
  left: 50%;
  transform: translateX(-50%);
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(4.8rem, 16.5vw, 15.5rem);
  font-weight: 400;
  letter-spacing: 0.08em;
  line-height: 0.85;
  color: rgba(255, 255, 255, 0.82);
  white-space: nowrap;
  z-index: 0;
  -webkit-mask-image: linear-gradient(180deg, rgba(0, 0, 0, 0.92) 0%, rgba(0, 0, 0, 0.25) 65%, transparent 100%);
  mask-image: linear-gradient(180deg, rgba(0, 0, 0, 0.92) 0%, rgba(0, 0, 0, 0.25) 65%, transparent 100%);
}

.glass-tag {
  background: rgba(255, 255, 255, 0.48);
  border: 1px solid rgba(255, 255, 255, 0.82);
  backdrop-filter: blur(16px);
}

.glass-chip {
  padding: 6px 14px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.48);
  border: 1px solid rgba(255, 255, 255, 0.82);
  backdrop-filter: blur(14px);
}

.avatar-glass-pill {
  display: inline-flex;
  align-items: center;
  padding: 6px 16px 6px 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.42);
  border: 1px solid rgba(255, 255, 255, 0.78);
  backdrop-filter: blur(20px);
  box-shadow: 0 12px 32px rgba(15, 40, 80, 0.07);
}

.avatar-circle {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 2px solid rgba(255, 255, 255, 0.95);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  font-weight: 700;
  font-size: 0.78rem;
}

/* Plan 1 & Bottom Cards: Frosted Translucent Glass (GPU-optimized) */
.glass-pricing-card {
  position: relative;
  border-radius: 30px;
  background: linear-gradient(
    140deg,
    rgba(255, 255, 255, 0.72) 0%,
    rgba(232, 243, 254, 0.48) 100%
  );
  border: 1px solid rgba(255, 255, 255, 0.88);
  box-shadow:
    0 20px 44px rgba(15, 45, 90, 0.07),
    inset 0 1px 2px rgba(255, 255, 255, 0.94);
  transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
}

.glass-pricing-card:hover {
  transform: translateY(-6px);
  border-color: rgba(255, 255, 255, 0.98);
  box-shadow:
    0 28px 56px rgba(20, 114, 255, 0.12),
    inset 0 1px 2px rgba(255, 255, 255, 0.98);
}

/* Plan 3: Asymmetric Sculpted Notched Corner Glass Card */
.notched-pricing-card {
  position: relative;
  border-radius: 30px 68px 30px 30px;
  background: linear-gradient(
    140deg,
    rgba(255, 255, 255, 0.74) 0%,
    rgba(232, 243, 254, 0.5) 100%
  );
  border: 1px solid rgba(255, 255, 255, 0.9);
  box-shadow:
    0 20px 44px rgba(15, 45, 90, 0.07),
    inset 0 1px 2px rgba(255, 255, 255, 0.94);
  transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
}

.notched-pricing-card:hover {
  transform: translateY(-6px);
  border-color: rgba(255, 255, 255, 0.98);
  box-shadow:
    0 28px 56px rgba(20, 114, 255, 0.12),
    inset 0 1px 2px rgba(255, 255, 255, 0.98);
}

/* Plan 2 (Popular): Anti-Mainstream Stepped Pedestal Cutout Shape */
.stepped-pricing-wrapper {
  position: relative;
  padding-top: 58px;
  transition: transform 0.3s ease;
}

.stepped-pricing-wrapper:hover {
  transform: translateY(-7px);
}

.stepped-pricing-tab {
  position: absolute;
  top: 0;
  left: 0;
  width: 126px;
  height: 59px;
  background: rgba(255, 255, 255, 0.92);
  border-top: 1px solid rgba(255, 255, 255, 0.98);
  border-left: 1px solid rgba(255, 255, 255, 0.98);
  border-radius: 30px 30px 0 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 3;
}

.pricing-fillet {
  position: absolute;
  bottom: 0;
  right: -35px;
  width: 36px;
  height: 36px;
  pointer-events: none;
}

.orb-3d-popular {
  width: 50px;
  height: 50px;
  margin-top: 18px;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, #67e8f9 0%, #0284c7 48%, #1e40af 95%);
  box-shadow:
    0 10px 24px rgba(2, 132, 199, 0.38),
    inset 0 2px 6px rgba(255, 255, 255, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.orb-popular-ring {
  position: absolute;
  inset: 4px;
  border-radius: 50%;
  border: 1.5px solid rgba(255, 255, 255, 0.55);
  border-bottom-color: transparent;
  transform: rotate(-30deg);
}

.stepped-popular-notch {
  position: absolute;
  top: 12px;
  right: 6px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 18px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid rgba(255, 255, 255, 0.98);
  font-size: 0.76rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #0066ff;
  box-shadow: 0 8px 20px rgba(20, 114, 255, 0.12);
}

.stepped-pricing-body {
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.92) 0%, rgba(244, 249, 255, 0.82) 100%);
  border: 1px solid rgba(255, 255, 255, 0.98);
  border-radius: 0 30px 30px 30px;
  padding: 34px 28px 30px 28px;
  box-shadow:
    0 24px 52px rgba(20, 114, 255, 0.11),
    inset 0 1px 2px rgba(255, 255, 255, 1);
}

.glass-emblem-box {
  width: 54px;
  height: 54px;
  border-radius: 18px;
  background: linear-gradient(145deg, rgba(56, 189, 248, 0.85) 0%, rgba(20, 114, 255, 0.85) 100%);
  border: 1.5px solid rgba(255, 255, 255, 0.9);
  box-shadow: 0 10px 22px rgba(20, 114, 255, 0.25), inset 0 2px 4px rgba(255, 255, 255, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
}

.corner-circle-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.48);
  border: 1px solid rgba(255, 255, 255, 0.85);
  color: #0f172a;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  transition: all 0.25s ease;
}

.corner-circle-btn:hover {
  background: #ffffff;
  color: #1472FF;
  transform: scale(1.08);
}

.price-glass-box {
  background: rgba(255, 255, 255, 0.45);
  border: 1px solid rgba(255, 255, 255, 0.78);
}

.popular-price-box {
  background: linear-gradient(135deg, rgba(224, 242, 254, 0.75) 0%, rgba(255, 255, 255, 0.9) 100%);
  border: 1px solid rgba(186, 230, 253, 0.9);
}

.note-glass {
  background: rgba(241, 245, 249, 0.75);
  border-left: 3px solid #1472FF;
}

/* Full-width Cobalt Pill CTA with Circle Arrow */
.btn-cobalt-full {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 9px 9px 9px 24px;
  border-radius: 999px;
  background: linear-gradient(135deg, #0072ff 0%, #0051d5 100%);
  color: #ffffff;
  font-weight: 600;
  font-size: 0.95rem;
  text-decoration: none;
  box-shadow:
    0 12px 28px rgba(0, 102, 255, 0.3),
    inset 0 1px 1px rgba(255, 255, 255, 0.4);
  transition: all 0.25s ease;
}

.btn-cobalt-full:hover {
  transform: translateY(-2px);
  box-shadow: 0 16px 34px rgba(0, 102, 255, 0.42);
}

.btn-cobalt-circle {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #ffffff;
  color: #0066ff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.25s ease;
}

/* Full-width Frosted White Pill Button */
.btn-frost-full {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 14px 22px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.78);
  border: 1px solid rgba(255, 255, 255, 0.95);
  color: #0f172a;
  font-weight: 600;
  font-size: 0.92rem;
  text-decoration: none;
  box-shadow: 0 8px 20px rgba(15, 23, 42, 0.05);
  transition: all 0.25s ease;
}

.btn-frost-full:hover {
  background: #ffffff;
  color: #1472FF;
  transform: translateY(-2px);
  box-shadow: 0 12px 28px rgba(20, 114, 255, 0.14);
}
</style>
