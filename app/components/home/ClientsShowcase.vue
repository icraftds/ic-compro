<template>
  <section
    v-if="clients.length || testimonials.length"
    id="klien"
    class="clients-section relative z-20 pt-16 pb-16 scroll-mt-24"
    aria-labelledby="clients-showcase-heading"
  >
    <!-- Header -->
    <div class="icraft-frame text-center max-w-[640px] mx-auto mb-11" data-motion-reveal>
      <h3 id="clients-showcase-heading" class="text-3xl md:text-4xl font-bold text-slate-900 mb-3 tracking-tight">
        {{ settings.clientsSheetTitle || 'Dipercaya oleh Mitra & Klien Kami' }}
      </h3>
      <p class="text-slate-600 text-sm md:text-base leading-relaxed max-w-[560px] mx-auto">
        {{ settings.clientsSheetSubtitle || 'Kolaborasi jangka panjang bersama perusahaan, instansi, dan institusi pendidikan.' }}
      </p>
    </div>

    <!-- Clean Bare Client Logos (No Cards, Direct on Canvas) -->
    <div v-if="normalizedClients.length" class="icraft-frame" :class="{ 'mb-14': testimonials.length }">
      <div class="clients-static-grid" role="list" aria-label="Daftar mitra dan klien iCraft">
        <template v-for="client in normalizedClients" :key="client.id || client.name">
          <a
            v-if="client.safeUrl"
            :href="client.safeUrl"
            target="_blank"
            rel="noopener noreferrer"
            :data-track-label="`Klien: ${client.displayName}`"
            data-track-category="client"
            class="client-logo-item is-clickable"
            role="listitem"
            :aria-label="`Kunjungi website ${client.name}`"
          >
            <img
              :src="client.src"
              :alt="client.name"
              class="client-logo-img"
              loading="lazy"
              decoding="async"
            />
            <span class="client-logo-name" aria-hidden="true">{{ client.displayName }}</span>
          </a>

          <div
            v-else
            class="client-logo-item is-static"
            role="listitem"
          >
            <img
              :src="client.src"
              :alt="client.name"
              class="client-logo-img"
              loading="lazy"
              decoding="async"
            />
            <span class="client-logo-name" aria-hidden="true">{{ client.displayName }}</span>
          </div>
        </template>
      </div>
    </div>

    <!-- Elevated Frosted Glass Testimonials Bento -->
    <div v-if="testimonials.length" class="icraft-frame">
      <div class="testimonials-shell">
        <div class="testimonials-header">
          <div>
            <p class="text-[11px] font-bold uppercase tracking-widest text-[#1472FF]">Suara Mitra</p>
            <h4 class="text-xl md:text-2xl font-bold text-slate-900 mt-0.5 tracking-tight">
              Testimoni Klien
            </h4>
          </div>
          <span class="testimonials-count-chip font-mono">
            {{ String(testimonials.length).padStart(2, '0') }} ULASAN
          </span>
        </div>

        <div class="testimonials-bento">
          <figure
            v-for="item in testimonials"
            :key="item.id || item.author"
            class="testimonial-glass-card"
            :class="{ 'is-spotlight': item.large }"
            data-motion-reveal
          >
            <div class="testimonial-card-top">
              <span class="testimonial-quote-orb" aria-hidden="true">
                <i class="fa-solid fa-quote-left text-xs"></i>
              </span>
              <span v-if="item.large" class="spotlight-pill">
                <i class="fa-solid fa-star text-[10px]" aria-hidden="true"></i>
                <span>Mitra Utama</span>
              </span>
            </div>

            <blockquote class="testimonial-review">
              “{{ item.review }}”
            </blockquote>

            <figcaption class="testimonial-author">
              <div class="testimonial-avatar" aria-hidden="true">
                {{ resolveInitial(item.author, item.initial) }}
              </div>
              <div class="testimonial-author-info">
                <div class="testimonial-author-name">{{ item.author }}</div>
                <div class="testimonial-author-role">{{ item.role }}</div>
              </div>
            </figcaption>
          </figure>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const { settings, clients, testimonials } = useCms()

function resolveClientUrl(raw?: string | null): string | undefined {
  const trimmed = String(raw || '').trim()
  if (!trimmed) return undefined
  if (/^(javascript|data|vbscript):/i.test(trimmed)) return undefined
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`
  try {
    const parsed = new URL(candidate)
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return undefined
    if (!parsed.hostname || !parsed.hostname.includes('.')) return undefined
    return parsed.href
  } catch {
    return undefined
  }
}

function resolveInitial(author?: string, initial?: string): string {
  const cleanInitial = String(initial || '').trim()
  if (cleanInitial) return cleanInitial
  const cleanAuthor = String(author || '').trim()
  return cleanAuthor ? cleanAuthor.charAt(0).toUpperCase() : '?'
}

const normalizedClients = computed(() =>
  clients.value.map(client => ({
    ...client,
    displayName: String(client.shortName || client.name || '').trim(),
    safeUrl: resolveClientUrl(client.url)
  }))
)
</script>

<style scoped>
.clients-section {
  width: 100%;
}

/* Clean Bare Client Logos */
.clients-static-grid {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 36px 64px;
  padding: 12px 0 32px;
}

.client-logo-item {
  position: relative;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  user-select: none;
  -webkit-user-select: none;
}

.client-logo-item.is-clickable {
  cursor: pointer;
}

.client-logo-item.is-static {
  cursor: default;
}

.client-logo-item.is-clickable:focus-visible {
  outline: 2px solid #1472FF;
  outline-offset: 8px;
  border-radius: 10px;
}

.client-logo-img {
  height: 48px;
  max-width: 165px;
  width: auto;
  object-fit: contain;
  filter: grayscale(100%) opacity(0.62);
  transition: filter 0.3s ease, transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.client-logo-item:hover .client-logo-img,
.client-logo-item:focus-visible .client-logo-img {
  filter: grayscale(0%) opacity(1);
  transform: translateY(-4px) scale(1.06);
}

.client-logo-name {
  position: absolute;
  bottom: -24px;
  left: 50%;
  transform: translate3d(-50%, 6px, 0);
  font-size: 0.76rem;
  font-weight: 600;
  color: #1472FF;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.25s ease, transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.client-logo-item:hover .client-logo-name,
.client-logo-item:focus-visible .client-logo-name {
  opacity: 1;
  transform: translate3d(-50%, 0, 0);
}

/* Elevated Testimonials Bento */
.testimonials-shell {
  border-top: 1px solid rgba(148, 163, 184, 0.22);
  padding-top: 32px;
}

.testimonials-header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 22px;
}

.testimonials-count-chip {
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: #1472FF;
  padding: 5px 12px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.75);
  border: 1px solid rgba(255, 255, 255, 0.96);
}

.testimonials-bento {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.testimonial-glass-card {
  margin: 0;
  min-width: 0;
  padding: 26px 26px 24px;
  border-radius: 24px 40px 24px 24px;
  background: linear-gradient(
    145deg,
    rgba(255, 255, 255, 0.84) 0%,
    rgba(232, 243, 254, 0.56) 100%
  );
  border: 1px solid rgba(255, 255, 255, 0.95);
  box-shadow:
    0 16px 36px rgba(15, 45, 90, 0.06),
    inset 0 1px 2px rgba(255, 255, 255, 0.98);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 18px;
  transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease;
}

.testimonial-glass-card:hover {
  transform: translateY(-4px);
  border-color: rgba(255, 255, 255, 1);
  box-shadow:
    0 24px 48px rgba(20, 114, 255, 0.11),
    inset 0 1px 2px rgba(255, 255, 255, 1);
}

.testimonial-glass-card.is-spotlight {
  grid-column: span 2;
  padding: 30px 32px 26px;
  border-radius: 28px 50px 28px 28px;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.92) 0%,
    rgba(226, 240, 255, 0.72) 100%
  );
}

.testimonial-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.testimonial-quote-orb {
  width: 36px;
  height: 36px;
  border-radius: 12px;
  background: linear-gradient(135deg, #0ea5e9 0%, #1472FF 100%);
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 18px rgba(20, 114, 255, 0.22);
}

.spotlight-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border-radius: 999px;
  background: rgba(20, 114, 255, 0.1);
  color: #1472FF;
  font-size: 0.72rem;
  font-weight: 700;
}

.testimonial-review {
  margin: 0;
  font-size: 0.96rem;
  line-height: 1.72;
  color: #1e293b;
  font-weight: 500;
  overflow-wrap: anywhere;
}

.testimonial-glass-card.is-spotlight .testimonial-review {
  font-size: clamp(1.02rem, 1.4vw, 1.16rem);
  line-height: 1.75;
  color: #0f172a;
}

.testimonial-author {
  display: flex;
  align-items: center;
  gap: 13px;
  padding-top: 14px;
  border-top: 1px solid rgba(148, 163, 184, 0.18);
}

.testimonial-avatar {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: linear-gradient(135deg, #38bdf8 0%, #1472FF 100%);
  color: #ffffff;
  font-weight: 700;
  font-size: 1rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 8px 16px rgba(20, 114, 255, 0.22);
}

.testimonial-author-info {
  min-width: 0;
}

.testimonial-author-name {
  font-size: 0.92rem;
  font-weight: 700;
  color: #0f172a;
  line-height: 1.3;
  overflow-wrap: anywhere;
}

.testimonial-author-role {
  font-size: 0.78rem;
  color: #64748b;
  margin-top: 2px;
  overflow-wrap: anywhere;
}

@media (max-width: 767px) {
  .clients-static-grid {
    gap: 30px 40px;
  }

  .testimonials-bento {
    grid-template-columns: 1fr;
    gap: 14px;
  }

  .testimonial-glass-card,
  .testimonial-glass-card.is-spotlight {
    grid-column: span 1;
    padding: 22px 20px;
    border-radius: 22px 34px 22px 22px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .client-logo-img,
  .client-logo-name,
  .testimonial-glass-card {
    transition: none !important;
  }

  .client-logo-item:hover .client-logo-img,
  .client-logo-item:focus-visible .client-logo-img,
  .testimonial-glass-card:hover {
    transform: none;
  }
}
</style>
