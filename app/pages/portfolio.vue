<template>
  <div class="portfolio-page icraft-frame icraft-page relative z-10">
    <!-- Giant Watermark Editorial Typography -->
    <div class="watermark-text select-none pointer-events-none" aria-hidden="true">
      PORTFOLIO
    </div>

    <!-- Hero Header Row (Bluebird Editorial Layout) -->
    <div class="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 pt-6">
      <div class="lg:col-span-7">
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-tag mb-4">
          <span class="w-2 h-2 rounded-full bg-[#00d2ff] animate-pulse"></span>
          <span class="text-xs font-semibold tracking-wider uppercase text-slate-700">{{ settings.portfolioBadge }}</span>
        </div>
        <h1 data-motion-intro class="text-4xl sm:text-5xl md:text-[3.6rem] leading-[1.08] tracking-tight text-slate-900 mb-4 font-semibold">
          {{ settings.portfolioTitleLine1 }}
          <span class="block font-light text-slate-600/95">{{ settings.portfolioTitleLine2 }}</span>
        </h1>
        <p class="text-slate-600 text-sm md:text-base max-w-[520px] leading-relaxed">
          {{ settings.portfolioSubtitle }}
        </p>
      </div>

      <!-- Right Column: Floating Glass Stats Pill & Category Filter Bar -->
      <div class="lg:col-span-5 flex flex-col lg:items-end justify-end gap-4">
        <div class="avatar-glass-pill">
          <div class="flex -space-x-2.5">
            <div class="avatar-circle bg-gradient-to-br from-sky-400 to-blue-600">W</div>
            <div class="avatar-circle bg-gradient-to-br from-cyan-400 to-teal-600">I</div>
            <div class="avatar-circle bg-gradient-to-br from-indigo-400 to-blue-700">S</div>
            <div class="avatar-circle bg-gradient-to-br from-blue-500 to-sky-300">E</div>
          </div>
          <div class="text-sm text-slate-700 pl-3 pr-2">
            <span class="text-slate-500 font-medium">Proyek</span>
            <strong class="ml-1.5 text-slate-900 font-bold">{{ projects.length }}</strong>
          </div>
        </div>

        <!-- Interactive Frosted Filter Pills -->
        <div class="flex flex-wrap gap-2">
          <NuxtLink v-for="category in ['', ...categories]" :key="category"
            :to="{ query: { kategori: category || undefined } }" custom v-slot="{ href, navigate }">
            <a :href="href ?? undefined" class="filter-glass-pill"
              :class="{ active: activeCategory === category }"
              :aria-current="activeCategory === category ? 'true' : undefined"
              @click="navigate">{{ category || 'Semua' }}</a>
          </NuxtLink>
        </div>
      </div>
    </div>

    <!-- ═══════════════════════════════════════════════════════════════════
         ANTI-MAINSTREAM GLASS & STEPPED CUTOUT PORTFOLIO GRID
         ═══════════════════════════════════════════════════════════════════ -->
    <p v-if="!filteredPortfolio.length" class="frosted-portfolio-card relative z-10 p-6" role="status">
      {{ pending ? 'Memuat proyek…' : error ? 'Portofolio belum bisa dimuat.' : 'Belum ada proyek dalam kategori ini.' }}
    </p>
    <div v-else class="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
      <div
        v-for="(item, idx) in filteredPortfolio"
        :key="item.id"
        class="portfolio-item-container" data-motion-reveal
      >
        <!-- Variant A (Odd indices): Anti-Mainstream Stepped Pedestal Cutout Card -->
        <div v-if="idx % 2 === 1" class="stepped-portfolio-wrapper h-full flex flex-col">
          <!-- Top-Left Raised Pedestal with 3D Glowing Orb -->
          <div class="stepped-portfolio-tab">
            <div class="orb-3d-icon" :style="{ background: item.orbGradient }">
              <i :class="item.icon" class="text-white text-sm relative z-10"></i>
              <div class="orb-ring"></div>
            </div>
            <svg class="portfolio-fillet" viewBox="0 0 34 34" fill="none">
              <path d="M0 0 C0 19 15 34 34 34 L0 34 Z" fill="rgba(255, 255, 255, 0.84)" />
            </svg>
          </div>

          <!-- Top-Right Floating Category & Arrow in Cutout Notch -->
          <div class="stepped-top-actions">
            <span class="px-3 py-1 rounded-full text-[11px] font-bold bg-white/60 border border-white/90 text-[#1472FF] backdrop-blur-md">
              {{ item.category }}
            </span>
            <a
              :href="item.demoUrl || whatsapp(`Halo iCraft, saya ingin mendiskusikan proyek seperti ${item.title}.`)"
              target="_blank"
              rel="noopener noreferrer"
              class="corner-circle-btn"
              :title="`${item.demoUrl ? 'Buka proyek' : 'Diskusikan proyek serupa'}: ${item.title}`"
              :data-track-label="`Portfolio: ${item.title}`"
            >
              <i class="fa-solid fa-arrow-right -rotate-45 text-xs"></i>
            </a>
          </div>

          <!-- Main Stepped Body -->
          <div class="stepped-portfolio-body flex-1 flex flex-col justify-between">
            <div>
              <!-- Interactive Glass UI Preview Window -->
              <div class="preview-glass-window mb-5" :style="{ background: item.previewBg }">
                <img
                  v-if="item.image"
                  :src="item.image"
                  :alt="item.title"
                  class="absolute inset-0 w-full h-full object-cover opacity-55 mix-blend-luminosity pointer-events-none"
                  loading="lazy" decoding="async"
                />
                <div class="preview-window-dots relative z-10">
                  <span></span><span></span><span></span>
                </div>
                <div class="preview-floating-ui relative z-10">
                  <div class="preview-metric-pill">
                    <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    <span>{{ item.metric }}</span>
                  </div>
                  <div class="preview-watermark">&lt;iCraft /&gt;</div>
                </div>
              </div>

              <h2 class="text-xl font-bold text-slate-900 mb-2">{{ item.title }}</h2>
              <p class="text-xs md:text-sm text-slate-600 leading-relaxed mb-5">
                {{ item.desc }}
              </p>
            </div>

            <div class="flex flex-wrap gap-1.5 pt-3 border-t border-slate-200/60">
              <span v-for="tech in item.stack" :key="tech" class="tech-chip">
                {{ tech }}
              </span>
            </div>
          </div>
        </div>

        <!-- Variant B (Even indices): Sculpted Translucent Frosted Glass Card with Notched Corner -->
        <div v-else class="frosted-portfolio-card p-6 md:p-7 h-full flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between gap-3 mb-4">
              <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-semibold bg-white/55 text-slate-700 border border-white/80">
                <i :class="item.icon" class="text-[#1472FF]"></i>
                {{ item.category }}
              </span>
              <a
                :href="item.demoUrl || whatsapp(`Halo iCraft, saya ingin mendiskusikan proyek seperti ${item.title}.`)"
                target="_blank"
                rel="noopener noreferrer"
                class="corner-circle-btn"
                :title="`${item.demoUrl ? 'Buka proyek' : 'Diskusikan proyek serupa'}: ${item.title}`"
                :data-track-label="`Portfolio: ${item.title}`"
              >
                <i class="fa-solid fa-arrow-right -rotate-45 text-xs"></i>
              </a>
            </div>

            <!-- Interactive Glass UI Preview Window -->
            <div class="preview-glass-window mb-5" :style="{ background: item.previewBg }">
              <img
                v-if="item.image"
                :src="item.image"
                :alt="item.title"
                class="absolute inset-0 w-full h-full object-cover opacity-55 mix-blend-luminosity pointer-events-none"
                loading="lazy" decoding="async"
              />
              <div class="preview-window-dots relative z-10">
                <span></span><span></span><span></span>
              </div>
              <div class="preview-floating-ui relative z-10">
                <div class="preview-metric-pill">
                  <span class="w-1.5 h-1.5 rounded-full bg-sky-400"></span>
                  <span>{{ item.metric }}</span>
                </div>
                <div class="preview-watermark">&lt;iCraft /&gt;</div>
              </div>
            </div>

            <h2 class="text-xl font-bold text-slate-900 mb-2">{{ item.title }}</h2>
            <p class="text-xs md:text-sm text-slate-600 leading-relaxed mb-5">
              {{ item.desc }}
            </p>
          </div>

          <div class="flex flex-wrap gap-1.5 pt-3 border-t border-white/60">
            <span v-for="tech in item.stack" :key="tech" class="tech-chip">
              {{ tech }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom Custom Project CTA Banner -->
    <div class="relative z-10 mt-16 cta-glass-banner p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
      <div>
        <span class="inline-block px-3 py-1 rounded-full text-xs font-bold bg-white/65 text-[#1472FF] mb-2">
          CUSTOM WEB &amp; DEPLOYMENT
        </span>
        <h3 class="text-2xl md:text-3xl font-bold text-slate-900">
          Ingin Membangun Sistem atau Website Serupa?
        </h3>
        <p class="text-sm text-slate-600 mt-1">
          Konsultasikan kebutuhan aplikasi tugas akhir, company profile, atau startup Anda bersama tim kami.
        </p>
      </div>
      <div class="flex flex-wrap items-center gap-3.5 shrink-0">
        <a
          :href="whatsapp()"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-cobalt-pill"
          data-track-label="CTA Portfolio: Konsultasi Gratis"
        >
          <span>Konsultasi Gratis</span>
          <span class="btn-cobalt-circle">
            <i class="fa-solid fa-chevron-right text-xs"></i>
          </span>
        </a>
        <NuxtLink to="/pricing" class="btn-frost-pill" data-track-label="CTA Portfolio: Cek Paket Hosting">
          Cek Paket Hosting
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'subpage' })

usePageSeo({
  title: 'Portofolio Website & Aplikasi — iCraft',
  description: 'Lihat contoh website, aplikasi, dan sistem digital yang dikembangkan iCraft Digital Service.'
})

const { settings, projects, pending, error } = useCms()
const whatsapp = useWhatsApp()
const route = useRoute()
const categories = computed(() => {
  const groups = [...new Set(projects.value.map(project => project.group).filter(Boolean))]
  const preferred = settings.value.portfolioCategories?.filter(group => groups.includes(group)) || []
  return [...new Set([...preferred, ...groups])]
})
const activeCategory = computed(() => typeof route.query.kategori === 'string' ? route.query.kategori : '')
const filteredPortfolio = computed(() => activeCategory.value
  ? projects.value.filter(project => project.group === activeCategory.value)
  : projects.value)
</script>

<style scoped>
.portfolio-item-container { min-width: 0; overflow-wrap: anywhere; }
/* Giant Watermark Editorial Typography */
.watermark-text {
  position: absolute;
  top: 55px;
  left: 50%;
  transform: translateX(-50%);
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(4.2rem, 15vw, 14rem);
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

.filter-glass-pill {
  padding: 7px 16px;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 600;
  color: #334155;
  background: rgba(255, 255, 255, 0.45);
  border: 1px solid rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(16px);
  cursor: pointer;
  transition: all 0.25s ease;
}

.filter-glass-pill:hover {
  background: rgba(255, 255, 255, 0.78);
  color: #0f172a;
}

.filter-glass-pill.active {
  background: #0066ff;
  border-color: #0066ff;
  color: #ffffff;
  box-shadow: 0 8px 20px rgba(0, 102, 255, 0.28);
}

/* Variant B: Sculpted Translucent Frosted Glass Card (GPU-optimized) */
.frosted-portfolio-card {
  border-radius: 30px 58px 30px 30px;
  background: linear-gradient(
    140deg,
    rgba(255, 255, 255, 0.74) 0%,
    rgba(232, 243, 254, 0.5) 100%
  );
  border: 1px solid rgba(255, 255, 255, 0.9);
  box-shadow:
    0 20px 44px rgba(15, 45, 90, 0.07),
    inset 0 1px 2px rgba(255, 255, 255, 0.95);
  transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
}

.frosted-portfolio-card:hover {
  transform: translateY(-6px);
  border-color: rgba(255, 255, 255, 0.98);
  box-shadow:
    0 28px 56px rgba(20, 114, 255, 0.13),
    inset 0 1px 2px rgba(255, 255, 255, 0.98);
}

/* Variant A: Anti-Mainstream Stepped Pedestal Cutout Portfolio Card */
.stepped-portfolio-wrapper {
  position: relative;
  padding-top: 52px;
  transition: transform 0.3s ease;
}

.stepped-portfolio-wrapper:hover {
  transform: translateY(-6px);
}

.stepped-portfolio-tab {
  position: absolute;
  top: 0;
  left: 0;
  width: 112px;
  height: 53px;
  background: rgba(255, 255, 255, 0.9);
  border-top: 1px solid rgba(255, 255, 255, 0.98);
  border-left: 1px solid rgba(255, 255, 255, 0.98);
  border-radius: 26px 26px 0 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 3;
}

.portfolio-fillet {
  position: absolute;
  bottom: 0;
  right: -33px;
  width: 34px;
  height: 34px;
  pointer-events: none;
}

.orb-3d-icon {
  width: 46px;
  height: 46px;
  margin-top: 16px;
  border-radius: 50%;
  box-shadow:
    0 8px 20px rgba(2, 132, 199, 0.35),
    inset 0 2px 6px rgba(255, 255, 255, 0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.orb-ring {
  position: absolute;
  inset: 4px;
  border-radius: 50%;
  border: 1.5px solid rgba(255, 255, 255, 0.55);
  border-bottom-color: transparent;
  transform: rotate(-25deg);
}

.stepped-top-actions {
  position: absolute;
  top: 9px;
  right: 4px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.stepped-portfolio-body {
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.9) 0%, rgba(244, 249, 255, 0.8) 100%);
  border: 1px solid rgba(255, 255, 255, 0.96);
  border-radius: 0 28px 28px 28px;
  padding: 28px 24px 24px 24px;
  box-shadow:
    0 20px 44px rgba(15, 45, 90, 0.08),
    inset 0 1px 2px rgba(255, 255, 255, 0.98);
}

/* Preview Glass Window inside each Portfolio Card */
.preview-glass-window {
  position: relative;
  height: 175px;
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.65);
  padding: 14px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  box-shadow: inset 0 2px 12px rgba(0, 0, 0, 0.15);
}

.preview-window-dots {
  display: flex;
  gap: 6px;
}

.preview-window-dots span {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.45);
}

.preview-floating-ui {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
}

.preview-metric-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.18);
  border: 1px solid rgba(255, 255, 255, 0.4);
  backdrop-filter: blur(12px);
  color: #ffffff;
  font-size: 0.72rem;
  font-weight: 600;
}

.preview-watermark {
  font-family: 'Fredoka', sans-serif;
  font-size: 1.35rem;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.24);
}

.corner-circle-btn {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.52);
  border: 1px solid rgba(255, 255, 255, 0.88);
  color: #0f172a;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  transition: all 0.25s ease;
}

.corner-circle-btn:hover {
  background: #1472FF;
  color: #ffffff;
  transform: scale(1.08);
}

.tech-chip {
  padding: 4px 11px;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 600;
  color: #334155;
  background: rgba(255, 255, 255, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.88);
}

.cta-glass-banner {
  border-radius: 34px;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.62) 0%, rgba(210, 232, 252, 0.42) 100%);
  border: 1px solid rgba(255, 255, 255, 0.88);
  backdrop-filter: blur(28px);
  box-shadow: 0 24px 55px rgba(20, 114, 255, 0.09);
}

.btn-cobalt-pill {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  padding: 8px 8px 8px 22px;
  border-radius: 999px;
  background: linear-gradient(135deg, #0072ff 0%, #0051d5 100%);
  color: #ffffff;
  font-weight: 600;
  font-size: 0.9rem;
  box-shadow: 0 12px 28px rgba(0, 102, 255, 0.3);
  text-decoration: none;
  transition: all 0.25s ease;
}

.btn-cobalt-pill:hover {
  transform: translateY(-2px);
  box-shadow: 0 16px 34px rgba(0, 102, 255, 0.4);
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
}

.btn-frost-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12px 24px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.82);
  border: 1px solid rgba(255, 255, 255, 0.95);
  color: #0f172a;
  font-weight: 600;
  font-size: 0.9rem;
  text-decoration: none;
  transition: all 0.25s ease;
}

.btn-frost-pill:hover {
  background: #ffffff;
  color: #1472FF;
  transform: translateY(-2px);
}
</style>
