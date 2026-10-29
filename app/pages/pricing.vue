<template>
  <div class="container max-w-[1200px] mx-auto px-5 pt-[100px] pb-[60px] relative z-[1]">
    <!-- Header -->
    <div class="section-header text-center mb-[60px]">
      <h1 class="text-[2.8rem] md:text-[3.8rem] text-[var(--text-dark)] m-0 mb-[15px]">
        Hosting Web <span>Tugas & Skripsi</span>
      </h1>
      <p class="text-[1.1rem] text-[var(--text-muted)] max-w-[600px] mx-auto leading-[1.6]">
        Solusi deployment website anti ribet buat mahasiswa. Fokus ke kodingan atau laporan aja, urusan server & online biar kami yang handle.
      </p>
    </div>

    <!-- Pricing Cards -->
    <div class="pricing-grid grid grid-cols-1 lg:grid-cols-3 gap-[30px] pb-[50px]">
      <div
        v-for="plan in plans"
        :key="plan.title"
        class="card"
        :class="{ popular: plan.popular }"
      >
        <div v-if="plan.popular" class="popular-badge">Paling Laris</div>
        <div class="card-header">
          <h3>{{ plan.title }}</h3>
          <div class="price">{{ plan.price }}<span>/project</span></div>
          <p>{{ plan.description }}</p>
        </div>
        <ul class="features">
          <li v-for="feat in plan.features" :key="feat.text">
            <i :class="feat.included ? 'fa-solid fa-check' : 'fa-solid fa-xmark'"></i>
            <span :style="!feat.included ? { color: 'var(--text-muted)' } : {}">{{ feat.text }}</span>
          </li>
        </ul>
        <div v-if="plan.note" class="note">{{ plan.note }}</div>
        <a
          :href="plan.ctaLink"
          class="btn"
          :class="plan.popular ? 'btn-primary' : 'btn-outline'"
        >
          {{ plan.ctaText }}
        </a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'subpage'
})

useHead({
  title: 'Jasa Hosting & Deployment - iCraft'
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
    ctaLink: '#'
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
    ctaLink: 'https://wa.me/6285174264123'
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
    ctaLink: '#'
  }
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

.pricing-grid {
  perspective: 1500px;
}

.card {
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-top: 1px solid rgba(255, 255, 255, 1);
  border-left: 1px solid rgba(255, 255, 255, 1);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 40px 30px;
  display: flex;
  flex-direction: column;
  position: relative;
  transform-style: preserve-3d;
  transition: all 0.5s cubic-bezier(0.25, 0.8, 0.25, 1);
}

.pricing-grid:hover .card {
  filter: blur(2px) brightness(0.7);
  transform: scale(0.95);
}

.pricing-grid .card:hover {
  filter: blur(0px) brightness(1);
  transform: rotateX(5deg) rotateY(-5deg) translateZ(30px) scale(1.05);
  box-shadow:
    -20px 20px 40px rgba(0, 0, 0, 0.08),
    0 0 30px rgba(0, 240, 255, 0.15);
  border-color: rgba(0, 240, 255, 0.1);
  z-index: 10;
}

.popular {
  background: rgba(20, 114, 255, 0.05);
  border-color: rgba(20, 114, 255, 0.2);
  box-shadow: 0 0 30px rgba(20, 114, 255, 0.15);
  transform: translateZ(15px);
}

.popular-badge {
  position: absolute;
  top: -15px;
  left: 50%;
  transform: translateX(-50%) translateZ(20px);
  background: linear-gradient(to right, var(--primary-dark), var(--primary));
  color: var(--text-dark);
  padding: 8px 25px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-family: 'Fredoka', sans-serif;
  font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
  box-shadow: 0 5px 15px rgba(0, 240, 255, 0.15);
}

.card-header {
  margin-bottom: 25px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
  padding-bottom: 25px;
  transform: translateZ(25px);
}

.card-header h3 {
  font-family: 'Fredoka', sans-serif;
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--text-dark);
  margin: 0 0 15px 0;
}

.price {
  font-size: 2.8rem;
  font-weight: 700;
  color: var(--text-dark);
  margin-bottom: 10px;
  display: flex;
  align-items: baseline;
  gap: 5px;
  text-shadow: 0 0 15px rgba(0, 240, 255, 0.1);
  font-family: 'Fredoka', sans-serif;
}

.price::before {
  content: 'Rp';
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--primary);
}

.price span {
  font-size: 1rem;
  color: var(--text-muted);
  font-weight: 400;
  text-shadow: none;
  font-family: 'Fredoka', sans-serif;
}

.card-header p {
  color: var(--text-muted);
  font-size: 0.95rem;
  line-height: 1.5;
  margin: 0;
}

.features {
  list-style: none;
  padding: 0;
  margin-bottom: 30px;
  flex-grow: 1;
  transform: translateZ(15px);
}

.features li {
  margin-bottom: 16px;
  display: flex;
  align-items: flex-start;
  gap: 12px;
  color: var(--text-dark);
  font-size: 0.95rem;
  line-height: 1.5;
}

.features i.fa-check {
  color: var(--primary);
  margin-top: 4px;
  font-size: 0.9rem;
  filter: drop-shadow(0 0 5px rgba(0, 240, 255, 0.5));
}

.features i.fa-xmark {
  color: #ef4444;
  margin-top: 4px;
  font-size: 0.9rem;
}

.note {
  font-size: 0.8rem;
  color: #64748b;
  font-style: italic;
  margin-top: -10px;
  margin-bottom: 25px;
  padding: 12px;
  background: rgba(0, 0, 0, 0.03);
  border-radius: 8px;
  border-left: 3px solid var(--primary-dark);
  transform: translateZ(10px);
}

.btn {
  display: block;
  width: 100%;
  padding: 16px;
  text-align: center;
  border-radius: 12px;
  font-family: 'Fredoka', sans-serif;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s ease;
  font-size: 1.1rem;
  transform: translateZ(30px);
  box-sizing: border-box;
}

.btn-primary {
  background: linear-gradient(135deg, var(--primary-dark), var(--primary));
  color: var(--text-dark);
  box-shadow: 0 4px 15px rgba(0, 240, 255, 0.1);
  border: none;
}

.btn-primary:hover {
  transform: translateZ(40px) translateY(-3px);
  box-shadow: 0 8px 25px rgba(0, 240, 255, 0.5);
}

.btn-outline {
  background: rgba(0, 0, 0, 0.03);
  color: var(--text-dark);
  border: 1px solid rgba(0, 0, 0, 0.1);
}

.btn-outline:hover {
  background: rgba(20, 114, 255, 0.05);
  border-color: var(--primary-dark);
  color: var(--primary-dark);
  transform: translateZ(40px) translateY(-3px);
}

@media (max-width: 1024px) {
  .pricing-grid {
    max-width: 450px;
    margin: 0 auto;
    gap: 40px;
  }
  .pricing-grid:hover .card {
    filter: none;
    transform: none;
  }
  .pricing-grid .card:hover {
    transform: translateY(-5px);
  }
  .popular {
    order: -1;
    transform: none;
  }
}
</style>

