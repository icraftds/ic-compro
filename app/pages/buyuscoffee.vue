<template>
  <div class="icraft-frame icraft-page relative z-[1] grid items-center gap-8 lg:grid-cols-2">
    <!-- Left Content -->
    <div class="content-left min-w-0 flex flex-col gap-6 w-full">
      <div class="section-header text-center md:text-left m-0">
        <h1 data-motion-intro class="text-[2.8rem] md:text-[3.5rem] m-0 mb-[15px]">
          Buy Us a <span>Coffee</span>
        </h1>
        <p class="text-[1.1rem] text-[var(--text-muted)] max-w-[500px] mx-auto md:mx-0">
          Suka dengan karya kami? Dukung tim iCraft secara sukarela.
        </p>
      </div>

      <div class="supporters w-full max-w-[500px] max-h-[400px] overflow-y-auto pr-2.5 mx-auto md:mx-0">
        <h3 class="text-[1.2rem] text-[var(--text-dark)] mb-5 text-center md:text-left">
          Dukungan Terbaru ❤️
        </h3>
        <div
          v-for="s in supporters"
          :key="s.name + s.message"
          class="supporter-item"
        >
          <div class="supporter-avatar">{{ s.initial }}</div>
          <div class="supporter-info">
            <h4>{{ s.name }} <span>membelikan {{ s.cups }} kopi</span></h4>
            <p>"{{ s.message }}"</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Right Isometric Coffee Card -->
    <div class="iso-wrapper flex-1 flex justify-center md:justify-end items-center w-full">
      <div class="coffee-card" data-motion-intro="next">
        <div class="coffee-icon-wrapper">
          <i class="fa-solid fa-mug-hot"></i>
        </div>

        <div class="coffee-options">
          <button
            v-for="opt in coffeeOptions"
            :key="opt.amount"
            type="button"
            class="coffee-btn"
            :aria-pressed="selectedAmount === opt.amount"
            :class="{ active: selectedAmount === opt.amount }"
            @click="selectedAmount = opt.amount"
          >
            ☕ x {{ opt.cups }}
            <span>{{ opt.label }}</span>
          </button>
        </div>

        <div>
          <div class="form-group">
            <input
              v-model="supporterName"
              type="text"
              class="form-control"
              placeholder="Nama (opsional)"
              aria-label="Nama (opsional)"
              maxlength="80"
            >
          </div>
          <div class="form-group">
            <textarea
              v-model="supporterMessage"
              class="form-control"
              placeholder="Pesan (opsional)"
              aria-label="Pesan (opsional)"
              maxlength="500"
            ></textarea>
          </div>
          <a :href="supportHref" target="_blank" rel="noopener noreferrer" class="btn-submit support-cta">
            Diskusikan dukungan Rp {{ formattedAmount }}
          </a>
          <a v-if="supportPage" :href="supportPage" target="_blank" rel="noopener noreferrer" class="support-page">Buka halaman dukungan</a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

definePageMeta({
  layout: 'subpage'
})

usePageSeo({
  title: 'Buy Us a Coffee - iCraft',
  description: 'Dukung tim iCraft dengan traktiran kopi. Setiap dukungan membantu kami terus membangun produk digital dan konten edukasi.'
})

const { settings } = useCms()
const whatsapp = useWhatsApp()
const supportPage = computed(() => {
  const url = settings.value.buyMeACoffeeUrl?.trim()
  return url && !/^https?:\/\/(?:www\.)?buymeacoffee\.com\/?$/i.test(url) ? url : ''
})
const selectedAmount = ref(45000)
const supporterName = ref('')
const supporterMessage = ref('')

const coffeeOptions = [
  { cups: 1, amount: 15000, label: 'Rp 15k' },
  { cups: 3, amount: 45000, label: 'Rp 45k' },
  { cups: 5, amount: 75000, label: 'Rp 75k' }
]

const formattedAmount = computed(() =>
  new Intl.NumberFormat('id-ID').format(selectedAmount.value)
)

const supportHref = computed(() => whatsapp([
  `Halo iCraft, saya ingin berdiskusi tentang dukungan sebesar Rp ${formattedAmount.value}.`,
  supporterName.value.trim() ? `Nama: ${supporterName.value.trim()}` : '',
  supporterMessage.value.trim()
].filter(Boolean).join('\n')))

const supporters = [
  { initial: 'R', name: 'Rizky', cups: 3, message: 'Keren banget UI-nya bang, sukses terus project-projectnya!' },
  { initial: 'A', name: 'Anonim', cups: 1, message: 'Semangat ngodingnya masbro.' },
  { initial: 'D', name: 'Dika', cups: 5, message: 'Wah ngebantu banget hostingannya, skripsi jadi aman sentosa!' },
  { initial: 'S', name: 'Siti', cups: 1, message: 'Makasih tutorialnya kak.' },
  { initial: 'B', name: 'Budi', cups: 3, message: 'Maju terus iCraft! Ditunggu konten barunya.' }
]
</script>

<style scoped>
.support-cta { display: block; text-align: center; }
.support-page { display: block; text-align: center; margin-top: .75rem; color: #994200; }

.section-header h1 {
  font-family: 'Fredoka', sans-serif;
  text-shadow: 0 0 20px rgba(255, 157, 0, 0.3);
}

.section-header h1 span {
  background: linear-gradient(135deg, #ff9d00, #ff5e00);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.iso-wrapper {
  perspective: 2000px;
}

.coffee-card {
  flex: 1;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-top: 1px solid rgba(255, 255, 255, 1);
  border-left: 1px solid rgba(255, 255, 255, 1);
  backdrop-filter: blur(25px);
  -webkit-backdrop-filter: blur(25px);
  border-radius: 24px;
  padding: 40px;
  transform: rotateX(15deg) rotateY(10deg);
  transform-style: preserve-3d;
  transition: all 0.5s ease;
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.03), 0 8px 16px rgba(0, 0, 0, 0.03);
}

.coffee-card:hover {
  transform: rotateX(0deg) rotateY(0deg) translateZ(30px);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.1), 0 0 30px rgba(255, 157, 0, 0.15);
  border-color: rgba(255, 157, 0, 0.3);
}

.coffee-icon-wrapper {
  width: 80px;
  height: 80px;
  background: rgba(255, 157, 0, 0.1);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.5rem;
  color: var(--coffee-color);
  margin: 0 auto 30px;
  border: 1px solid rgba(255, 157, 0, 0.3);
  box-shadow: 0 0 20px rgba(255, 157, 0, 0.2);
  transform: translateZ(40px);
}

.coffee-options {
  display: flex;
  gap: 15px;
  margin-bottom: 25px;
  transform: translateZ(30px);
}

.coffee-btn {
  flex: 1;
  padding: 15px 10px;
  background: rgba(0, 0, 0, 0.05);
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 12px;
  color: var(--text-dark);
  font-family: 'Fredoka', sans-serif;
  font-size: 1.2rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
}

.coffee-btn span {
  font-size: 0.8rem;
  color: var(--text-muted);
  font-family: 'Fredoka', sans-serif;
  font-weight: 400;
}

.coffee-btn:hover,
.coffee-btn.active {
  background: rgba(255, 157, 0, 0.1);
  border-color: var(--coffee-color);
  color: var(--coffee-color);
  box-shadow: 0 5px 15px rgba(255, 157, 0, 0.2);
}

.form-group {
  margin-bottom: 20px;
  transform: translateZ(20px);
}

.form-control {
  width: 100%;
  background: rgba(0, 0, 0, 0.02);
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 12px;
  color: var(--text-dark);
  padding: 15px;
  font-family: 'Fredoka', sans-serif;
  font-size: 1rem;
  box-sizing: border-box;
  transition: all 0.3s ease;
}

.form-control::placeholder {
  color: rgba(0, 0, 0, 0.4);
}

.form-control:focus {
  outline: none;
  border-color: var(--coffee-color);
  box-shadow: 0 0 15px rgba(255, 157, 0, 0.2);
  background: rgba(0, 0, 0, 0.05);
}

textarea.form-control {
  resize: vertical;
  min-height: 100px;
}

.btn-submit {
  display: block;
  width: 100%;
  padding: 16px;
  background: linear-gradient(135deg, #ff5e00, #ff9d00);
  color: white;
  border: none;
  border-radius: 12px;
  font-family: 'Fredoka', sans-serif;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(255, 157, 0, 0.3);
  transform: translateZ(30px);
}

.btn-submit:hover {
  transform: translateZ(40px) translateY(-3px);
  box-shadow: 0 8px 25px rgba(255, 157, 0, 0.5);
}

.supporters::-webkit-scrollbar {
  width: 6px;
}

.supporters::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.2);
  border-radius: 10px;
}

.supporter-item {
  background: rgba(20, 114, 255, 0.05);
  border: 1px solid rgba(0, 0, 0, 0.05);
  border-radius: 15px;
  padding: 15px;
  margin-bottom: 15px;
  display: flex;
  align-items: flex-start;
  gap: 15px;
  backdrop-filter: blur(10px);
}

.supporter-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, #fff, #f0f0f0);
  border: 1px solid rgba(255, 157, 0, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  color: var(--coffee-color);
  flex-shrink: 0;
}

.supporter-info h4 {
  margin: 0 0 5px 0;
  font-size: 0.95rem;
  color: var(--text-dark);
}

.supporter-info h4 span {
  color: var(--text-muted);
  font-weight: 400;
  font-size: 0.85rem;
}

.supporter-info p {
  margin: 0;
  font-size: 0.9rem;
  color: var(--text-muted);
  font-style: italic;
}

@media (max-width: 768px) {
  .coffee-card,
  .coffee-card:hover {
    transform: none;
    padding: 30px 20px;
    width: 100%;
    box-sizing: border-box;
  }
}
</style>

