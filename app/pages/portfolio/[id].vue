<template>
  <div class="project-detail-page icraft-frame icraft-page relative z-10">
    <!-- Giant Editorial Watermark (Matches /portfolio) -->
    <div class="watermark-text select-none pointer-events-none" aria-hidden="true">
      SHOWCASE
    </div>

    <!-- Loading / Not Found -->
    <div v-if="!project" class="relative z-10 frosted-empty-card">
      <p class="text-slate-600 text-base mb-5">
        {{ pending ? 'Memuat detail proyek…' : 'Proyek tidak ditemukan.' }}
      </p>
      <NuxtLink to="/portfolio" class="btn-frost-pill">
        <i class="fa-solid fa-arrow-left text-xs mr-2"></i>
        <span>Kembali ke Portofolio</span>
      </NuxtLink>
    </div>

    <article v-else class="relative z-10 pt-4">
      <!-- Top Bar: Back Pill + Project Index & Prev/Next Switcher -->
      <div class="flex flex-wrap items-center justify-between gap-4 mb-8" data-motion-intro>
        <NuxtLink to="/portfolio" class="back-glass-pill">
          <span class="back-circle">
            <i class="fa-solid fa-arrow-left text-[11px]"></i>
          </span>
          <span>Kembali ke Portofolio</span>
        </NuxtLink>

        <div v-if="projects.length > 1" class="nav-glass-pill">
          <NuxtLink
            v-if="prevProject"
            :to="`/portfolio/${prevProject.id}`"
            class="nav-step-btn"
            :title="`Sebelumnya: ${prevProject.title}`"
            aria-label="Proyek sebelumnya"
          >
            <i class="fa-solid fa-chevron-left text-[11px]"></i>
          </NuxtLink>
          <span class="font-mono text-xs font-bold text-slate-700 px-2">
            {{ projectIndexLabel }} / {{ String(projects.length).padStart(2, '0') }}
          </span>
          <NuxtLink
            v-if="nextProject"
            :to="`/portfolio/${nextProject.id}`"
            class="nav-step-btn"
            :title="`Berikutnya: ${nextProject.title}`"
            aria-label="Proyek berikutnya"
          >
            <i class="fa-solid fa-chevron-right text-[11px]"></i>
          </NuxtLink>
        </div>
      </div>

      <!-- Main Asymmetric Showcase Stage (7 cols Visual + 5 cols Sculpted Stepped Spec Card) -->
      <section class="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-stretch mb-16" data-motion-intro>
        <!-- LEFT: Sculpted Glass Showcase Stage (Full Uncropped Screenshot) -->
        <div class="lg:col-span-7 flex flex-col">
          <div class="showcase-stage-shell h-full flex flex-col">
            <!-- Ambient Glow Backing -->
            <div class="stage-ambient-frame flex-1 flex flex-col" :style="{ background: project.previewBg }">
              <div class="stage-window-chrome">
                <div class="stage-dots"><span></span><span></span><span></span></div>
                <div class="stage-address-pill font-mono">
                  <i class="fa-solid fa-globe text-[10px] opacity-75"></i>
                  <span class="truncate">{{ displayHost }}</span>
                </div>
                <a
                  v-if="liveUrl"
                  :href="liveUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="stage-ext-link"
                  title="Buka website di tab baru"
                >
                  <i class="fa-solid fa-arrow-up-right-from-square text-[11px]"></i>
                </a>
                <span v-else class="text-[11px] font-bold text-white/70">&lt;iCraft /&gt;</span>
              </div>

              <!-- Full Uncropped Media Container -->
              <div class="stage-media-canvas relative flex-1">
                <img
                  v-if="activeMedia"
                  :key="activeMedia"
                  :src="activeMedia"
                  :alt="`Showcase ${project.title} (${activeMediaIdx + 1})`"
                  class="stage-media-img"
                />
                <div v-else class="stage-media-fallback">
                  <div class="fallback-orb" :style="{ background: project.orbGradient }">
                    <i :class="project.icon" class="text-white text-3xl"></i>
                  </div>
                  <p class="text-white text-xl font-bold mt-4">{{ project.title }}</p>
                  <p class="text-white/75 text-xs mt-1">{{ project.metric }}</p>
                </div>

                <!-- Prev / Next Gallery Arrows (Only when > 1 photo) -->
                <template v-if="mediaItems.length > 1">
                  <button
                    type="button"
                    class="stage-nav-btn left-3"
                    aria-label="Foto sebelumnya"
                    @click="stepMedia(-1)"
                  >
                    <i class="fa-solid fa-chevron-left text-xs"></i>
                  </button>
                  <button
                    type="button"
                    class="stage-nav-btn right-3"
                    aria-label="Foto berikutnya"
                    @click="stepMedia(1)"
                  >
                    <i class="fa-solid fa-chevron-right text-xs"></i>
                  </button>
                </template>
              </div>
            </div>

            <!-- Interactive Thumbnail Strip (Only when > 1 photo) -->
            <div v-if="mediaItems.length > 1" class="stage-thumbs-strip" role="tablist" aria-label="Galeri tampilan proyek">
              <button
                v-for="(src, idx) in mediaItems"
                :key="src"
                type="button"
                role="tab"
                :aria-selected="idx === activeMediaIdx"
                class="stage-thumb-btn"
                :class="{ active: idx === activeMediaIdx }"
                @click="activeMediaIdx = idx"
              >
                <img :src="src" :alt="`${project.title} preview ${idx + 1}`" class="w-full h-full object-cover object-top" loading="lazy" />
              </button>
            </div>

            <!-- Subtle Bottom Meta Bar inside Stage -->
            <div class="stage-footer-bar">
              <div class="flex items-center gap-2.5 min-w-0">
                <span class="stage-badge-blue">
                  <i :class="project.icon" class="text-[11px]"></i>
                  {{ project.category }}
                </span>
                <span v-if="project.metric" class="text-xs font-semibold text-slate-600 truncate">
                  {{ project.metric }}
                </span>
              </div>
              <div class="flex items-center gap-3 shrink-0">
                <span v-if="mediaItems.length > 1" class="font-mono text-[11px] font-bold text-slate-500">
                  {{ String(activeMediaIdx + 1).padStart(2, '0') }} / {{ String(mediaItems.length).padStart(2, '0') }}
                </span>
                <a
                  v-if="liveUrl"
                  :href="liveUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-xs font-bold text-[#1472FF] hover:underline inline-flex items-center gap-1.5"
                >
                  <span>Live Preview</span>
                  <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
                </a>
              </div>
            </div>
          </div>
        </div>

        <!-- RIGHT: Sculpted Stepped Pedestal Spec Card (Signature iCraft Aesthetic) -->
        <div class="lg:col-span-5 flex flex-col">
          <div class="stepped-spec-wrapper h-full flex flex-col">
            <!-- Raised Pedestal Tab with 3D Glowing Orb -->
            <div class="stepped-spec-tab">
              <div class="orb-3d-icon" :style="{ background: project.orbGradient }">
                <i :class="project.icon" class="text-white text-base relative z-10"></i>
                <div class="orb-ring"></div>
              </div>
              <svg class="spec-fillet" viewBox="0 0 34 34" fill="none">
                <path d="M0 0 C0 19 15 34 34 34 L0 34 Z" fill="rgba(255, 255, 255, 0.88)" />
              </svg>
            </div>

            <!-- Floating Index Pill in Cutout Notch -->
            <div class="stepped-notch-meta">
              <span class="font-mono text-[11px] font-bold tracking-wider uppercase text-[#1472FF] px-3 py-1 rounded-full bg-white/70 border border-white/95">
                PROJECT {{ projectIndexLabel }}
              </span>
            </div>

            <!-- Sculpted Frosted Body -->
            <div class="stepped-spec-body flex-1 flex flex-col justify-between">
              <div>
                <h1 class="spec-title">{{ project.title }}</h1>

              <p class="spec-desc">{{ project.desc }}</p>

              <!-- Structured Mini-Bento Metadata -->
              <div class="spec-meta-grid">
                <div class="spec-meta-cell">
                  <span class="spec-cell-label">Kategori</span>
                  <span class="spec-cell-value">{{ project.category }}</span>
                </div>
                <div v-if="project.group" class="spec-meta-cell">
                  <span class="spec-cell-label">Sektor</span>
                  <span class="spec-cell-value">{{ project.group }}</span>
                </div>
                <div v-if="caseDetails.client" class="spec-meta-cell">
                  <span class="spec-cell-label">Klien</span>
                  <span class="spec-cell-value">{{ caseDetails.client }}</span>
                </div>
                <div v-if="caseDetails.year || caseDetails.duration" class="spec-meta-cell">
                  <span class="spec-cell-label">Tahun / Durasi</span>
                  <span class="spec-cell-value">
                    {{ [caseDetails.year, caseDetails.duration].filter(Boolean).join(' · ') }}
                  </span>
                </div>
                <div v-if="caseDetails.role" class="spec-meta-cell sm:col-span-2">
                  <span class="spec-cell-label">Lingkup Kerja</span>
                  <span class="spec-cell-value">{{ caseDetails.role }}</span>
                </div>
                <div v-else-if="project.metric" class="spec-meta-cell sm:col-span-2">
                  <span class="spec-cell-label">Highlight</span>
                  <span class="spec-cell-value">{{ project.metric }}</span>
                </div>
              </div>

              <!-- Tech Stack with Brand Logos -->
              <div v-if="project.stack?.length" class="mt-6 pt-5 border-t border-slate-200/70">
                <div class="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-3">
                  Tech Stack
                </div>
                <div class="flex flex-wrap gap-2">
                  <div v-for="tech in project.stack" :key="tech" class="spec-tech-pill">
                    <span
                      class="spec-tech-icon"
                      :style="{ color: getTechLogo(tech).color, backgroundColor: getTechLogo(tech).bg }"
                    >
                      <i :class="getTechLogo(tech).icon"></i>
                    </span>
                    <span class="text-xs font-semibold text-slate-800">{{ tech }}</span>
                  </div>
                </div>
              </div>
              </div>

              <!-- Action CTAs -->
              <div class="mt-7 pt-5 border-t border-slate-200/70 flex flex-wrap items-center gap-3">
                <a
                  :href="consultUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn-cobalt-pill flex-1 justify-between"
                  :data-track-label="`Portfolio Detail CTA: ${project.title}`"
                >
                  <span>Diskusikan Proyek Serupa</span>
                  <span class="btn-cobalt-circle">
                    <i class="fa-solid fa-chevron-right text-xs"></i>
                  </span>
                </a>

                <a
                  v-if="liveUrl"
                  :href="liveUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn-frost-pill"
                  :data-track-label="`Portfolio Detail Live: ${project.title}`"
                >
                  <span>Kunjungi Website</span>
                  <i class="fa-solid fa-arrow-up-right-from-square text-[11px] ml-2"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Case Study Deep-Dive Band (Impact Metrics + Challenge/Solution + Key Features) -->
      <section v-if="hasCaseStudy" class="case-study-band mb-16 space-y-7" data-motion-reveal>
        <!-- Impact Metrics Strip -->
        <div v-if="caseDetails.results?.length" class="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div
            v-for="(stat, sIdx) in caseDetails.results"
            :key="sIdx"
            class="impact-glass-card"
          >
            <div class="text-2xl md:text-3xl font-bold text-[#1472FF] tracking-tight">
              {{ stat.value }}
            </div>
            <div class="text-xs md:text-sm font-semibold text-slate-600 mt-1">
              {{ stat.label }}
            </div>
          </div>
        </div>

        <!-- 2-Column Tantangan & Solusi -->
        <div v-if="caseDetails.challenge || caseDetails.solution" class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div v-if="caseDetails.challenge" class="narrative-glass-card">
            <div class="flex items-center gap-3 mb-4">
              <div class="narrative-icon-orb is-amber">
                <i class="fa-solid fa-compass-drafting text-sm"></i>
              </div>
              <div>
                <p class="text-[11px] font-bold uppercase tracking-widest text-slate-400">01 · Latar Belakang</p>
                <h2 class="text-xl font-bold text-slate-900">Tantangan Proyek</h2>
              </div>
            </div>
            <p class="text-sm md:text-base text-slate-600 leading-relaxed">
              {{ caseDetails.challenge }}
            </p>
          </div>

          <div v-if="caseDetails.solution" class="narrative-glass-card">
            <div class="flex items-center gap-3 mb-4">
              <div class="narrative-icon-orb is-blue">
                <i class="fa-solid fa-wand-magic-sparkles text-sm"></i>
              </div>
              <div>
                <p class="text-[11px] font-bold uppercase tracking-widest text-slate-400">02 · Pendekatan</p>
                <h2 class="text-xl font-bold text-slate-900">Solusi &amp; Arsitektur</h2>
              </div>
            </div>
            <p class="text-sm md:text-base text-slate-600 leading-relaxed">
              {{ caseDetails.solution }}
            </p>
          </div>
        </div>

        <!-- Fitur Utama & Deliverables -->
        <div v-if="caseDetails.features?.length" class="features-glass-panel">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <p class="text-[11px] font-bold uppercase tracking-widest text-[#1472FF]">03 · Deliverables</p>
              <h2 class="text-xl md:text-2xl font-bold text-slate-900 mt-1">Fitur Utama yang Dibangun</h2>
            </div>
            <span class="text-xs font-semibold text-slate-500">
              {{ caseDetails.features.length }} kapabilitas inti
            </span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div
              v-for="(feat, fIdx) in caseDetails.features"
              :key="fIdx"
              class="feature-item-cell"
            >
              <span class="feature-num font-mono">{{ String(fIdx + 1).padStart(2, '0') }}</span>
              <span class="text-sm font-medium text-slate-700 leading-relaxed">{{ feat }}</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Proyek Lainnya (Cohesive Sculpted Frosted Cards with Thumbnails) -->
      <section v-if="otherProjects.length" class="pt-4 pb-8" data-motion-reveal>
        <div class="flex items-end justify-between gap-4 mb-7">
          <div>
            <p class="text-xs font-bold uppercase tracking-widest text-[#1472FF] mb-1">Eksplorasi Karya</p>
            <h2 class="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">Proyek Lainnya</h2>
          </div>
          <NuxtLink to="/portfolio" class="btn-frost-pill text-xs px-5 py-2.5">
            Lihat Semua
          </NuxtLink>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
          <NuxtLink
            v-for="other in otherProjects"
            :key="other.id"
            :to="`/portfolio/${other.id}`"
            class="related-glass-card group"
          >
            <div class="related-thumb" :style="{ background: other.previewBg }">
              <img
                v-if="other.image"
                :src="other.image"
                :alt="other.title"
                class="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div v-else class="w-full h-full flex items-center justify-center text-white/85 font-bold text-sm">
                {{ other.title }}
              </div>
            </div>

            <div class="p-5 flex-1 flex flex-col justify-between">
              <div>
                <div class="flex items-center justify-between gap-2 mb-2">
                  <span class="text-[11px] font-bold text-[#1472FF]">{{ other.category }}</span>
                  <span class="related-arrow">
                    <i class="fa-solid fa-arrow-right -rotate-45 text-[10px]"></i>
                  </span>
                </div>
                <h3 class="text-lg font-bold text-slate-900 mb-1.5 group-hover:text-[#1472FF] transition-colors">
                  {{ other.title }}
                </h3>
                <p class="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                  {{ other.desc }}
                </p>
              </div>

              <div v-if="other.stack?.length" class="flex flex-wrap gap-1.5 pt-3 mt-4 border-t border-white/70">
                <span v-for="tech in other.stack.slice(0, 3)" :key="tech" class="related-tech-chip">
                  <i :class="getTechLogo(tech).icon" :style="{ color: getTechLogo(tech).color }" class="text-[10px]"></i>
                  <span>{{ tech }}</span>
                </span>
              </div>
            </div>
          </NuxtLink>
        </div>
      </section>
    </article>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { getTechLogo } from '~/utils/techStackLogo'

definePageMeta({ layout: 'subpage' })

const route = useRoute()
const { projects, pending } = useCms()
const whatsapp = useWhatsApp()

const projectId = computed(() => String(route.params.id || ''))
const projectIdx = computed(() => projects.value.findIndex(p => p.id === projectId.value))
const project = computed(() => (projectIdx.value >= 0 ? projects.value[projectIdx.value] : null))
const projectIndexLabel = computed(() => String((projectIdx.value >= 0 ? projectIdx.value : 0) + 1).padStart(2, '0'))

const prevProject = computed(() => {
  if (projects.value.length <= 1 || projectIdx.value < 0) return null
  return projects.value[(projectIdx.value - 1 + projects.value.length) % projects.value.length]
})

const nextProject = computed(() => {
  if (projects.value.length <= 1 || projectIdx.value < 0) return null
  return projects.value[(projectIdx.value + 1) % projects.value.length]
})

usePageSeo({
  title: computed(() => project.value ? `${project.value.title} — Portofolio iCraft` : 'Detail Proyek — iCraft'),
  description: computed(() => project.value?.desc || 'Detail studi kasus portofolio iCraft Digital Service.')
})

const liveUrl = computed(() => {
  const raw = String(project.value?.demoUrl || '').trim()
  if (!raw || /wa\.me|api\.whatsapp\.com/i.test(raw)) return ''
  return /^https?:\/\//i.test(raw) ? raw : `https://${raw}`
})

const displayHost = computed(() => {
  if (!liveUrl.value) return 'icraftds.id/portfolio'
  try {
    return new URL(liveUrl.value).hostname.replace(/^www\./, '')
  } catch {
    return liveUrl.value
  }
})

const consultUrl = computed(() =>
  whatsapp(`Halo iCraft, saya tertarik mendiskusikan proyek seperti ${project.value?.title || 'portofolio iCraft'}.`)
)

const otherProjects = computed(() =>
  projects.value.filter(p => p.id !== projectId.value).slice(0, 3)
)

const caseDetails = computed(() => (project.value?.details && typeof project.value.details === 'object') ? project.value.details : {})
const hasCaseStudy = computed(() => Boolean(
  caseDetails.value.challenge ||
  caseDetails.value.solution ||
  (caseDetails.value.features && caseDetails.value.features.length) ||
  (caseDetails.value.results && caseDetails.value.results.length)
))

const mediaItems = computed(() => {
  const list = [
    project.value?.image,
    ...(Array.isArray(project.value?.gallery) ? project.value.gallery : [])
  ]
    .map(s => String(s || '').trim())
    .filter(Boolean)
  return [...new Set(list)]
})

const activeMediaIdx = ref(0)
const activeMedia = computed(() => mediaItems.value[activeMediaIdx.value] || '')

watch(projectId, () => {
  activeMediaIdx.value = 0
})

function stepMedia(delta: number) {
  const len = mediaItems.value.length
  if (len <= 1) return
  activeMediaIdx.value = (activeMediaIdx.value + delta + len) % len
}
</script>

<style scoped>
.watermark-text {
  position: absolute;
  top: 55px;
  left: 50%;
  transform: translateX(-50%);
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(4.2rem, 15vw, 13.5rem);
  font-weight: 400;
  letter-spacing: 0.08em;
  line-height: 0.85;
  color: rgba(255, 255, 255, 0.78);
  white-space: nowrap;
  z-index: 0;
  -webkit-mask-image: linear-gradient(180deg, rgba(0, 0, 0, 0.9) 0%, rgba(0, 0, 0, 0.2) 65%, transparent 100%);
  mask-image: linear-gradient(180deg, rgba(0, 0, 0, 0.9) 0%, rgba(0, 0, 0, 0.2) 65%, transparent 100%);
}

.frosted-empty-card {
  max-width: 560px;
  margin: 60px auto;
  padding: 40px 28px;
  text-align: center;
  border-radius: 30px;
  background: rgba(255, 255, 255, 0.78);
  border: 1px solid rgba(255, 255, 255, 0.95);
}

/* Top Navigation Pills */
.back-glass-pill {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 6px 18px 6px 6px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(16px);
  color: #0f172a;
  font-size: 0.84rem;
  font-weight: 600;
  text-decoration: none;
  box-shadow: 0 10px 24px rgba(15, 45, 90, 0.06);
  transition: transform 0.2s ease, background-color 0.2s ease;
}

.back-glass-pill:hover {
  background: #ffffff;
  transform: translateX(-2px);
}

.back-circle {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: #1472FF;
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.nav-glass-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 5px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.68);
  border: 1px solid rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(16px);
  box-shadow: 0 10px 24px rgba(15, 45, 90, 0.06);
}

.nav-step-btn {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.85);
  color: #0f172a;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  transition: all 0.2s ease;
}

.nav-step-btn:hover {
  background: #1472FF;
  color: #ffffff;
}

/* LEFT: Sculpted Glass Showcase Stage */
.showcase-stage-shell {
  border-radius: 32px;
  padding: 14px;
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.84) 0%, rgba(232, 243, 254, 0.6) 100%);
  border: 1px solid rgba(255, 255, 255, 0.96);
  box-shadow:
    0 26px 60px rgba(15, 45, 90, 0.1),
    inset 0 1px 2px rgba(255, 255, 255, 0.98);
}

.stage-ambient-frame {
  border-radius: 22px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.55);
  box-shadow: inset 0 2px 16px rgba(0, 0, 0, 0.14);
}

.stage-window-chrome {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 14px;
  background: rgba(15, 23, 42, 0.36);
  backdrop-filter: blur(12px);
}

.stage-dots {
  display: flex;
  gap: 6px;
}

.stage-dots span {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.5);
}

.stage-address-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.16);
  color: #ffffff;
  font-size: 0.7rem;
  max-width: 240px;
}

.stage-ext-link {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.18);
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  transition: background-color 0.2s ease;
}

.stage-ext-link:hover {
  background: rgba(255, 255, 255, 0.32);
}

.stage-media-canvas {
  width: 100%;
  aspect-ratio: 16 / 10;
  padding: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.stage-media-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 12px;
  box-shadow: 0 18px 40px rgba(15, 23, 42, 0.28);
  background: #ffffff;
}

.stage-nav-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.7);
  background: rgba(15, 23, 42, 0.55);
  backdrop-filter: blur(8px);
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.stage-nav-btn:hover {
  background: #1472FF;
  transform: translateY(-50%) scale(1.06);
}

.stage-thumbs-strip {
  display: flex;
  gap: 10px;
  padding: 12px 2px 2px;
  overflow-x: auto;
}

.stage-thumb-btn {
  width: 92px;
  aspect-ratio: 16 / 10;
  flex-shrink: 0;
  border-radius: 10px;
  overflow: hidden;
  border: 2px solid transparent;
  padding: 0;
  background: #ffffff;
  opacity: 0.65;
  cursor: pointer;
  transition: opacity 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
}

.stage-thumb-btn:hover {
  opacity: 0.92;
}

.stage-thumb-btn.active {
  opacity: 1;
  border-color: #1472FF;
  box-shadow: 0 6px 16px rgba(20, 114, 255, 0.22);
}

.stage-media-fallback {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.fallback-orb {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.28);
}

.stage-footer-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 8px 4px;
}

.stage-badge-blue {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border-radius: 999px;
  background: rgba(20, 114, 255, 0.1);
  color: #1472FF;
  font-size: 0.74rem;
  font-weight: 700;
}

/* RIGHT: Sculpted Stepped Pedestal Spec Card */
.stepped-spec-wrapper {
  position: relative;
  padding-top: 54px;
}

.stepped-spec-tab {
  position: absolute;
  top: 0;
  left: 0;
  width: 114px;
  height: 55px;
  background: rgba(255, 255, 255, 0.9);
  border-top: 1px solid rgba(255, 255, 255, 0.98);
  border-left: 1px solid rgba(255, 255, 255, 0.98);
  border-radius: 26px 26px 0 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 3;
}

.spec-fillet {
  position: absolute;
  bottom: 0;
  right: -33px;
  width: 34px;
  height: 34px;
  pointer-events: none;
}

.orb-3d-icon {
  width: 48px;
  height: 48px;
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

.stepped-notch-meta {
  position: absolute;
  top: 10px;
  right: 4px;
}

.stepped-spec-body {
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.92) 0%, rgba(244, 249, 255, 0.84) 100%);
  border: 1px solid rgba(255, 255, 255, 0.98);
  border-radius: 0 30px 30px 30px;
  padding: 30px 26px 26px;
  box-shadow:
    0 24px 54px rgba(15, 45, 90, 0.09),
    inset 0 1px 2px rgba(255, 255, 255, 0.98);
}

.spec-title {
  font-size: clamp(1.75rem, 3vw, 2.35rem);
  font-weight: 700;
  line-height: 1.12;
  letter-spacing: -0.02em;
  color: #0f172a;
  margin: 0 0 12px;
}

.spec-desc {
  font-size: 0.94rem;
  line-height: 1.7;
  color: #475569;
  margin: 0 0 20px;
}

.spec-meta-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.spec-meta-cell {
  padding: 11px 14px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.72);
  border: 1px solid rgba(226, 232, 240, 0.85);
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.spec-cell-label {
  font-size: 0.68rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #94a3b8;
}

.spec-cell-value {
  font-size: 0.84rem;
  font-weight: 700;
  color: #0f172a;
}

.spec-tech-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px 12px 5px 6px;
  border-radius: 12px;
  background: #ffffff;
  border: 1px solid rgba(226, 232, 240, 0.9);
  box-shadow: 0 4px 10px rgba(15, 45, 90, 0.04);
}

.spec-tech-icon {
  width: 24px;
  height: 24px;
  border-radius: 7px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
}

/* Signature iCraft CTA Buttons */
.btn-cobalt-pill {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 7px 7px 7px 20px;
  border-radius: 999px;
  background: linear-gradient(135deg, #0072ff 0%, #0051d5 100%);
  color: #ffffff;
  font-weight: 600;
  font-size: 0.86rem;
  box-shadow: 0 12px 28px rgba(0, 102, 255, 0.28);
  text-decoration: none;
  transition: all 0.25s ease;
}

.btn-cobalt-pill:hover {
  transform: translateY(-2px);
  box-shadow: 0 16px 34px rgba(0, 102, 255, 0.38);
}

.btn-cobalt-circle {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #ffffff;
  color: #0066ff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.btn-frost-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 11px 20px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid rgba(255, 255, 255, 0.96);
  color: #0f172a;
  font-weight: 600;
  font-size: 0.84rem;
  text-decoration: none;
  box-shadow: 0 8px 20px rgba(15, 45, 90, 0.05);
  transition: all 0.25s ease;
}

.btn-frost-pill:hover {
  background: #ffffff;
  color: #1472FF;
  transform: translateY(-2px);
}

/* Related Frosted Cards */
.impact-glass-card {
  padding: 22px 24px;
  border-radius: 24px;
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.86) 0%, rgba(232, 243, 254, 0.56) 100%);
  border: 1px solid rgba(255, 255, 255, 0.96);
  box-shadow: 0 14px 32px rgba(15, 45, 90, 0.06);
}

.narrative-glass-card {
  padding: 28px;
  border-radius: 28px;
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.88) 0%, rgba(244, 249, 255, 0.72) 100%);
  border: 1px solid rgba(255, 255, 255, 0.96);
  box-shadow: 0 18px 42px rgba(15, 45, 90, 0.07);
}

.narrative-icon-orb {
  width: 42px;
  height: 42px;
  border-radius: 14px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  flex-shrink: 0;
}

.narrative-icon-orb.is-amber {
  background: linear-gradient(135deg, #f59e0b 0%, #ea580c 100%);
  box-shadow: 0 8px 20px rgba(234, 88, 12, 0.25);
}

.narrative-icon-orb.is-blue {
  background: linear-gradient(135deg, #0ea5e9 0%, #1472FF 100%);
  box-shadow: 0 8px 20px rgba(20, 114, 255, 0.28);
}

.features-glass-panel {
  padding: 28px;
  border-radius: 28px;
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.88) 0%, rgba(232, 243, 254, 0.58) 100%);
  border: 1px solid rgba(255, 255, 255, 0.96);
  box-shadow: 0 18px 42px rgba(15, 45, 90, 0.07);
}

.feature-item-cell {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.76);
  border: 1px solid rgba(226, 232, 240, 0.85);
}

.feature-num {
  font-size: 0.72rem;
  font-weight: 700;
  color: #1472FF;
  background: rgba(20, 114, 255, 0.1);
  padding: 3px 8px;
  border-radius: 8px;
  flex-shrink: 0;
  margin-top: 2px;
}

.related-glass-card {
  display: flex;
  flex-direction: column;
  text-decoration: none;
  border-radius: 24px 44px 24px 24px;
  overflow: hidden;
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.82) 0%, rgba(232, 243, 254, 0.55) 100%);
  border: 1px solid rgba(255, 255, 255, 0.94);
  box-shadow: 0 16px 36px rgba(15, 45, 90, 0.06);
  transition: transform 0.28s ease, box-shadow 0.28s ease;
}

.related-glass-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 24px 48px rgba(20, 114, 255, 0.12);
}

.related-thumb {
  aspect-ratio: 16 / 10;
  overflow: hidden;
}

.related-arrow {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.8);
  color: #0f172a;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.related-glass-card:hover .related-arrow {
  background: #1472FF;
  color: #ffffff;
}

.related-tech-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 9px;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 600;
  color: #334155;
  background: rgba(255, 255, 255, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.92);
}
</style>
