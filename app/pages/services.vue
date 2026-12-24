<script setup lang="ts">
definePageMeta({ layout: 'subpage' })

usePageSeo({
  title: 'Jasa Website, Aplikasi & Sistem Digital — iCraft',
  description: 'Pembuatan website dan aplikasi, layanan hosting, pengelolaan iklan digital, serta Mobile Device Management untuk bisnis.'
})

const whatsapp = useWhatsApp()
const development = [
  { title: 'Website bisnis', icon: 'fa-window-maximize', description: 'Company profile, landing page, dan toko online yang mudah digunakan di desktop dan ponsel.' },
  { title: 'Aplikasi web', icon: 'fa-laptop-code', description: 'Portal pelanggan, aplikasi internal, dan dashboard yang dirancang sesuai alur kerja Anda.' },
  { title: 'Sistem digital', icon: 'fa-diagram-project', description: 'Digitalisasi proses operasional, integrasi data, dan pengembangan sistem sesuai kebutuhan.' }
]
</script>

<template>
  <section class="site-container site-page-head" id="pengembangan">
    <h1 data-motion-intro>Website, aplikasi &amp; sistem digital</h1>
    <p class="site-lead" data-motion-intro="next">Dari menentukan kebutuhan hingga peluncuran, kami membantu membangun produk digital untuk bisnis dan organisasi.</p>
    <div class="site-actions" data-motion-intro="last">
      <a :href="whatsapp('Halo iCraft, saya ingin berdiskusi tentang pembuatan website atau aplikasi.')" class="site-button" target="_blank" rel="noopener noreferrer">Diskusikan proyek <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
      <NuxtLink to="/portfolio" class="site-button site-button-outline">Lihat portofolio</NuxtLink>
    </div>
  </section>

  <section class="site-container site-section site-section-first" aria-labelledby="development-heading">
    <div class="site-heading"><h2 id="development-heading">Yang bisa kami buat</h2></div>
    <div class="site-grid site-grid-three">
      <article v-for="item in development" :key="item.title" class="site-card service-card" data-motion-reveal>
        <span class="site-icon"><i class="fa-solid" :class="item.icon" aria-hidden="true"></i></span>
        <h3>{{ item.title }}</h3><p>{{ item.description }}</p>
      </article>
    </div>
  </section>

  <section class="site-container site-section" aria-labelledby="other-services-heading">
    <div class="site-heading"><h2 id="other-services-heading">Layanan lainnya</h2></div>
    <div class="site-grid">
      <article class="site-card service-card" data-motion-reveal id="hosting">
        <span class="site-icon"><i class="fa-solid fa-server" aria-hidden="true"></i></span>
        <h3>Hosting &amp; deployment</h3>
        <p>Penyiapan server, domain, SSL, dan deployment untuk website atau aplikasi Anda.</p>
        <NuxtLink to="/pricing" class="site-link">Lihat layanan hosting <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></NuxtLink>
      </article>
      <article class="site-card service-card" data-motion-reveal id="iklan">
        <span class="site-icon"><i class="fa-solid fa-bullhorn" aria-hidden="true"></i></span>
        <h3>Iklan digital</h3>
        <p>Penyiapan kampanye, pemilihan audiens, dan pemantauan performa sesuai tujuan iklan.</p>
        <a :href="whatsapp('Halo iCraft, saya ingin berkonsultasi tentang iklan digital.')" class="site-link" target="_blank" rel="noopener noreferrer">Konsultasi iklan <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
      </article>
      <article class="site-card service-card" data-motion-reveal id="mdm">
        <span class="site-icon"><i class="fa-solid fa-mobile-screen" aria-hidden="true"></i></span>
        <h3>Mobile Device Management</h3>
        <p>Pendaftaran perangkat kerja, pengaturan konfigurasi dan aplikasi, serta penerapan kebijakan perangkat secara terpusat.</p>
        <a :href="whatsapp('Halo iCraft, saya ingin berkonsultasi tentang Mobile Device Management.')" class="site-link" target="_blank" rel="noopener noreferrer">Konsultasi MDM <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
      </article>
    </div>
  </section>
</template>
