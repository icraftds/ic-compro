<template>
  <div class="pricing-page icraft-frame icraft-page relative z-10">
    <!-- Giant Watermark Editorial Typography -->
    <div class="watermark-text select-none pointer-events-none" aria-hidden="true">
      HOSTING
    </div>

    <!-- Hero Header Row (Bluebird Editorial Layout) -->
    <div class="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 pt-6">
      <div class="lg:col-span-7">
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-tag mb-4">
          <span class="w-2 h-2 rounded-full bg-[#00d2ff] animate-pulse"></span>
          <span class="text-xs font-semibold tracking-wider uppercase text-slate-700">{{ settings.pricingBadge }}</span>
        </div>
        <h1 data-motion-intro class="text-4xl sm:text-5xl md:text-[3.6rem] leading-[1.08] tracking-tight text-slate-900 mb-4 font-semibold">
          {{ settings.pricingTitleLine1 }}
          <span class="block font-light text-slate-600/95">{{ settings.pricingTitleLine2 }}</span>
        </h1>
        <p class="text-slate-600 text-sm md:text-base max-w-[520px] leading-relaxed">
          {{ settings.pricingSubtitle }}
        </p>
      </div>

      <div class="lg:col-span-5 flex flex-col lg:items-end gap-3">
        <div class="flex flex-wrap gap-2 text-xs font-semibold text-slate-600">
          <span class="glass-chip">Domain &amp; SSL</span>
          <span class="glass-chip">Hosting aplikasi</span>
          <span class="glass-chip">Bantuan deployment</span>
        </div>
        <a :href="whatsapp('Halo iCraft, saya ingin berdiskusi tentang hosting dan deployment.')" class="hosting-cta"
          target="_blank" rel="noopener noreferrer">Konsultasi hosting <span aria-hidden="true">›</span></a>
      </div>
    </div>

    <!-- ═══════════════════════════════════════════════════════════════════
         ANTI-MAINSTREAM GLASS & STEPPED CUTOUT PRICING CARDS
         ═══════════════════════════════════════════════════════════════════ -->
    <p v-if="!pricing.length" class="glass-pricing-card relative z-10 p-6 mb-8" role="status">
      {{ pending ? 'Memuat paket…' : error ? 'Paket belum bisa dimuat. Hubungi tim iCraft untuk informasi harga.' : 'Hubungi tim iCraft untuk penawaran hosting.' }}
    </p>
    <div v-else class="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch mb-12">
      <template v-for="(plan, idx) in pricing" :key="plan.id">
        <!-- POPULAR PLAN: Anti-Mainstream Stepped Pedestal Cutout Card -->
        <div
          v-if="plan.popular"
          class="lg:col-span-4 stepped-pricing-wrapper flex flex-col" data-motion-reveal
        >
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
                  {{ plan.badge || 'Full Managed • Sidang Ready' }}
                </span>
                <a
                  :href="plan.ctaLink || whatsapp(`Halo iCraft, saya ingin bertanya tentang ${plan.title}.`)"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="corner-circle-btn static-btn"
                  :aria-label="plan.ctaText || plan.title"
                >
                  <i class="fa-solid fa-arrow-right -rotate-45 text-xs"></i>
                </a>
              </div>

              <h2 class="text-2xl md:text-[1.65rem] font-bold text-slate-900 mb-2">
                {{ plan.title }}
              </h2>
              <p class="text-xs md:text-sm text-slate-600 leading-relaxed mb-6">
                {{ plan.description }}
              </p>

              <!-- Highlighted Price Box -->
              <div class="popular-price-box p-4 rounded-2xl mb-6 flex flex-wrap items-baseline gap-2 justify-between">
                <div class="flex items-baseline gap-1.5">
                  <span class="text-xs font-bold uppercase tracking-wider text-[#1472FF]">Rp</span>
                  <span class="text-5xl font-semibold tracking-tight text-slate-900">{{ plan.price }}</span>
                  <span class="text-xs text-slate-500 font-medium">{{ plan.period || '/ proyek' }}</span>
                </div>
                <span class="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#1472FF]/10 text-[#1472FF]">
                  TERIMA BERES
                </span>
              </div>

              <ul class="space-y-3.5 mb-6">
                <li
                  v-for="feat in plan.features"
                  :key="feat.text"
                  class="flex items-start gap-3 text-sm"
                >
                  <span
                    class="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-[10px] shadow-sm"
                    :class="feat.included ? 'bg-[#1472FF] text-white' : 'bg-slate-400/15 text-slate-400'"
                  >
                    <i :class="feat.included ? 'fa-solid fa-check' : 'fa-solid fa-xmark'"></i>
                  </span>
                  <span :class="feat.included ? 'text-slate-800 font-medium' : 'text-slate-400 line-through'">
                    {{ feat.text }}
                  </span>
                </li>
              </ul>

              <div v-if="plan.note" class="note-glass p-3.5 rounded-2xl text-xs text-slate-600 mb-6">
                {{ plan.note }}
              </div>
            </div>

            <a
              :href="plan.ctaLink || whatsapp(`Halo iCraft, saya ingin bertanya tentang ${plan.title}.`)"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-cobalt-full group"
              :data-track-label="`Pricing: ${plan.title}`"
            >
              <span>{{ plan.ctaText || 'Pilih paket' }}</span>
              <span class="btn-cobalt-circle group-hover:translate-x-0.5">
                <i class="fa-solid fa-chevron-right text-xs"></i>
              </span>
            </a>
          </div>
        </div>

        <!-- STANDARD / HIGH-SPEC PLAN: Sculpted Translucent Frosted or Notched Glass Card -->
        <div
          v-else
          class="lg:col-span-4 p-7 md:p-8 flex flex-col justify-between" data-motion-reveal
          :class="idx === 0 ? 'glass-pricing-card' : 'notched-pricing-card'"
        >
          <div>
            <div class="flex items-start justify-between gap-3 mb-5">
              <div class="glass-emblem-box">
                <i
                  :class="idx === 0 ? 'fa-solid fa-cloud-arrow-up' : 'fa-solid fa-microchip'"
                  class="text-xl text-white"
                ></i>
              </div>
              <a :href="plan.ctaLink || whatsapp(`Halo iCraft, saya ingin bertanya tentang ${plan.title}.`)" target="_blank" rel="noopener noreferrer" class="corner-circle-btn" :aria-label="plan.ctaText || plan.title">
                <i class="fa-solid fa-arrow-right -rotate-45 text-xs"></i>
              </a>
            </div>

            <span class="inline-block px-3 py-1 rounded-full text-[11px] font-semibold bg-white/50 text-slate-700 border border-white/75 mb-3">
              {{ plan.badge || (idx === 0 ? 'Starter Deployment' : 'High Spec • Team Project') }}
            </span>
            <h2 class="text-2xl font-bold text-slate-900 mb-2">{{ plan.title }}</h2>
            <p class="text-xs md:text-sm text-slate-600 leading-relaxed mb-6">
              {{ plan.description }}
            </p>

            <!-- Big Editorial Price -->
            <div class="price-glass-box p-4 rounded-2xl mb-6 flex flex-wrap items-baseline gap-1.5">
              <span class="text-xs font-bold uppercase tracking-wider text-[#1472FF]">Rp</span>
              <span class="text-4xl md:text-5xl font-light tracking-tight text-slate-900">{{ plan.price }}</span>
              <span class="text-xs text-slate-500 font-medium">{{ plan.period || '/ proyek' }}</span>
            </div>

            <ul class="space-y-3.5 mb-8">
              <li
                v-for="feat in plan.features"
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

            <div v-if="plan.note" class="note-glass p-3.5 rounded-2xl text-xs text-slate-600 mb-6">
              {{ plan.note }}
            </div>
          </div>

          <a :href="plan.ctaLink || whatsapp(`Halo iCraft, saya ingin bertanya tentang ${plan.title}.`)" target="_blank" rel="noopener noreferrer" class="btn-frost-full" :data-track-label="`Pricing: ${plan.title}`">
            <span>{{ plan.ctaText || 'Pilih paket' }}</span>
            <i class="fa-solid fa-arrow-right text-xs"></i>
          </a>
        </div>
      </template>
    </div>

    <!-- ═══════════════════════════════════════════════════════════════════
         BOTTOM GLASS HIGHLIGHTS BENTO (GARANSI & WORKFLOW)
         ═══════════════════════════════════════════════════════════════════ -->
    <div class="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-4">
      <div class="glass-pricing-card p-6 flex items-center gap-4">
        <div class="w-12 h-12 rounded-2xl bg-white/65 border border-white flex items-center justify-center text-[#1472FF] text-lg shrink-0">
          <i class="fa-solid fa-wrench"></i>
        </div>
        <div>
          <h3 class="font-bold text-slate-900 text-sm md:text-base">Bantuan deployment</h3>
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
          <h3 class="font-bold text-slate-900 text-sm md:text-base">SSL untuk HTTPS</h3>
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
          <h3 class="font-bold text-slate-900 text-sm md:text-base">Konsultasi hosting</h3>
          <p class="text-xs text-slate-600 leading-relaxed mt-0.5">
            Pendampingan via chat personal hingga sesi presentasi / sidang selesai.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'subpage' })

usePageSeo({
  title: 'Layanan Hosting & Deployment Website — iCraft',
  description: 'Hosting dan deployment untuk website bisnis, aplikasi, dan proyek akademik. Konsultasikan server, domain, dan SSL dengan iCraft.'
})

const { settings, pricing, pending, error } = useCms()
const whatsapp = useWhatsApp()
</script>

<style scoped>
.pricing-page h1 { overflow-wrap: anywhere; }
.hosting-cta { display: inline-flex; align-items: center; gap: .5rem; width: fit-content; border-radius: 999px; background: #1262dd; color: white; padding: .6rem 1rem; font-weight: 650; }
.hosting-cta:hover { background: #0e4fb6; }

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
