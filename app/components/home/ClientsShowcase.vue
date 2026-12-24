<template>
  <section
    v-if="clients.length || testimonials.length"
    id="klien"
    class="clients-section relative z-20 pt-16 pb-16 scroll-mt-24"
    aria-labelledby="clients-showcase-heading"
  >
    <!-- Header (direct on canvas, no outer card) -->
    <div class="icraft-frame text-center max-w-[640px] mx-auto mb-12">
      <h3 id="clients-showcase-heading" class="text-3xl md:text-4xl font-bold text-slate-900 mb-3 tracking-tight">
        {{ settings.clientsSheetTitle || 'Dipercaya oleh Mitra & Klien Kami' }}
      </h3>
      <p class="text-slate-600 text-sm md:text-base leading-relaxed">
        {{ settings.clientsSheetSubtitle || 'Klien dan mitra pengembangan iCraft.' }}
      </p>
    </div>

    <!-- Static Client Logos Row/Grid -->
    <div v-if="clients.length" class="icraft-frame" :class="{ 'mb-16': testimonials.length }">
      <div class="clients-static-grid">
        <component
          :is="client.url ? 'a' : 'div'"
          v-for="client in clients"
          :key="client.id || client.name"
          :href="client.url ? (`https://${client.url.replace(/^https?:\/\//, '')}`) : undefined"
          :target="client.url ? '_blank' : undefined"
          :rel="client.url ? 'noopener noreferrer' : undefined"
          :data-track-label="`Klien: ${client.shortName || client.name}`"
          data-track-category="client"
          class="client-logo-item"
          :class="{ 'is-clickable': !!client.url }"
        >
          <img :src="client.src" :alt="client.name" class="client-logo-img" loading="lazy" decoding="async" />
          <span class="client-logo-name">
            {{ client.shortName || client.name }}
          </span>
        </component>
      </div>
    </div>

    <!-- Clean 3-Column Typographic Testimonials (No Cards, Zero Layout Shift) -->
    <div v-if="testimonials.length" class="icraft-frame">
      <div class="testimonials-block">
        <div class="testimonials-header">
          <h4 class="text-sm font-bold uppercase tracking-widest text-slate-500">
            Testimoni Klien
          </h4>
        </div>

        <div class="testimonials-columns">
          <blockquote
            v-for="item in testimonials"
            :key="item.id || item.author"
            class="testimonial-col"
            data-motion-reveal
          >
            <p class="testimonial-text">“{{ item.review }}”</p>
            <footer class="testimonial-footer">
              <div class="font-bold text-slate-900 text-sm">{{ item.author }}</div>
              <div class="text-xs text-slate-500 mt-0.5">{{ item.role }}</div>
            </footer>
          </blockquote>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { settings, clients, testimonials } = useCms()
</script>

<style scoped>
.clients-section {
  width: 100%;
}

.clients-static-grid {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 36px 64px;
  padding: 12px 0 28px;
}

.client-logo-item {
  position: relative;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  user-select: none;
}

.client-logo-item.is-clickable {
  cursor: pointer;
}

.client-logo-img {
  height: 48px;
  max-width: 165px;
  width: auto;
  object-fit: contain;
  filter: grayscale(100%) opacity(0.62);
  transition: filter 0.3s ease, transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.client-logo-item:hover .client-logo-img {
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

.client-logo-item:hover .client-logo-name {
  opacity: 1;
  transform: translate3d(-50%, 0, 0);
}

/* Clean 3-Column Typographic Testimonials (No Cards, Zero Shift) */
.testimonials-block {
  border-top: 1px solid rgba(15, 23, 42, 0.12);
  padding-top: 28px;
}

.testimonials-header {
  margin-bottom: 24px;
}

.testimonials-columns {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 32px;
}

.testimonial-col {
  margin: 0;
  padding-left: 20px;
  border-left: 2px solid rgba(20, 114, 255, 0.28);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 18px;
}

.testimonial-text {
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.7;
  color: #1e293b;
  font-weight: 500;
}

.testimonial-footer {
  margin-top: auto;
}

@media (max-width: 900px) {
  .clients-static-grid {
    gap: 32px 40px;
  }
  .testimonials-columns {
    grid-template-columns: 1fr;
    gap: 28px;
  }
}
</style>
