<template>
  <div
    class="bs-overlay"
    :class="{ active: open }"
    :inert="!open"
    @click.self="emit('close')"
  >
    <div ref="containerRef" class="bs-container" role="dialog" aria-labelledby="contact-sheet-heading">
      <button type="button" class="bs-drag" @click="emit('close')" aria-label="Tutup formulir kontak"></button>
      <div class="bs-header">
        <h2 id="contact-sheet-heading">Hubungi <span>Kami</span></h2>
        <p>Ada proyek luar biasa yang ingin dibangun? Mari diskusikan bersama.</p>
      </div>
      <div class="bs-content">
        <div class="bs-info">
          <div class="bs-info-card" style="margin-bottom: 15px;">
            <div class="bs-icon"><i class="fa-solid fa-envelope"></i></div>
            <div class="bs-details">
              <h3>Email</h3>
              <p>{{ settings.email || 'icraft.digitals@gmail.com' }}</p>
            </div>
          </div>
          <div class="bs-info-card" style="margin-bottom: 15px;">
            <div class="bs-icon"><i class="fa-brands fa-whatsapp"></i></div>
            <div class="bs-details">
              <h3>WhatsApp</h3>
              <p>{{ settings.phoneDisplay || '+62 851-7426-4123' }}</p>
            </div>
          </div>
          <div class="bs-info-card">
            <div class="bs-icon"><i class="fa-solid fa-building"></i></div>
            <div class="bs-details">
              <h3>Alamat Kantor</h3>
              <p style="line-height: 1.4; font-size: 0.85rem;">
                {{ settings.address || 'Jl. Mitra Sejati Raya C2 No.5, Cinunuk, Kec. Cileunyi, Kab. Bandung, Jawa Barat 40624' }}
              </p>
            </div>
          </div>
        </div>
        <div class="bs-form">
          <div ref="input1Ref" class="bs-input-wrapper">
            <input v-model="form.name" type="text" class="form-control" placeholder="Nama Lengkap" aria-label="Nama Lengkap">
            <i class="fa-solid fa-user bs-input-icon"></i>
          </div>
          <div ref="input2Ref" class="bs-input-wrapper">
            <input v-model="form.email" type="email" class="form-control" placeholder="Alamat Email" aria-label="Alamat Email">
            <i class="fa-regular fa-envelope bs-input-icon"></i>
          </div>
          <div class="bs-input-wrapper">
            <textarea
              v-model="form.message"
              class="form-control"
              placeholder="Pesan atau detail proyek..." aria-label="Pesan atau detail proyek"
              style="min-height: 100px; resize: none;"
            ></textarea>
            <i class="fa-regular fa-message bs-input-icon"></i>
          </div>
          <p v-if="feedbackMsg" :style="{ color: feedbackSuccess ? '#16a34a' : '#dc2626', fontSize: '0.88rem', marginBottom: '12px', fontWeight: 600 }">
            {{ feedbackMsg }}
          </p>
          <button type="button" class="bs-btn-submit" :disabled="submitting" @click="submitMessage">
            <span v-if="submitting">Mengirim...</span>
            <span v-else>Kirim Pesan <i class="fa-solid fa-paper-plane" style="margin-left:8px;"></i></span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'

defineProps<{
  open: boolean
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

const { settings } = useCms()

const containerRef = ref<HTMLElement | null>(null)
const input1Ref = ref<HTMLElement | null>(null)
const input2Ref = ref<HTMLElement | null>(null)

const form = reactive({
  name: '',
  email: '',
  message: ''
})

const submitting = ref(false)
const feedbackMsg = ref('')
const feedbackSuccess = ref(false)

async function submitMessage() {
  if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
    feedbackSuccess.value = false
    feedbackMsg.value = 'Mohon lengkapi nama, email, dan pesan Anda.'
    return
  }

  submitting.value = true
  feedbackMsg.value = ''
  try {
    await $fetch('/api/messages', {
      method: 'POST',
      body: {
        name: form.name,
        email: form.email,
        message: form.message
      }
    })
    feedbackSuccess.value = true
    feedbackMsg.value = 'Terima kasih! Pesan Anda telah diterima oleh tim iCraft.'
    form.name = ''
    form.email = ''
    form.message = ''
  } catch (err: any) {
    feedbackSuccess.value = false
    feedbackMsg.value = err?.data?.statusMessage || 'Gagal mengirim pesan. Silakan coba lagi.'
  } finally {
    submitting.value = false
  }
}

defineExpose({
  containerRef,
  input1Ref,
  input2Ref
})
</script>

<style scoped>
.bs-overlay {
  position: fixed;
  inset: 0;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(8px);
  z-index: 999999;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.4s ease;
}

.bs-overlay.active {
  opacity: 1;
  pointer-events: auto;
}

.bs-container {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%) translateY(100%);
  width: 100%;
  max-width: 1000px;
  background: rgba(255, 255, 255, 0.95);
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-bottom: none;
  border-radius: 40px 40px 0 0;
  padding: 30px 50px 50px;
  box-sizing: border-box;
  box-shadow: 0 -20px 50px rgba(0, 0, 0, 0.1);
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
  color: #111;
}

.bs-overlay.active .bs-container {
  transform: translateX(-50%) translateY(0);
}

.bs-drag {
  width: 60px;
  height: 6px;
  background: rgba(0, 0, 0, 0.15);
  border-radius: 10px;
  margin: 0 auto 30px auto;
  cursor: pointer;
}

.bs-header {
  text-align: center;
  margin-bottom: 40px;
}

.bs-header h2 {
  font-size: 2.5rem;
  margin: 0 0 10px 0;
  color: #111;
}

.bs-header h2 span {
  color: #1472FF;
}

.bs-header p {
  color: #444;
  margin: 0;
}

.bs-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
}

.bs-info-card {
  background: #fff;
  border: 1px solid rgba(0, 0, 0, 0.05);
  border-radius: 20px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 20px;
  transition: all 0.3s;
}

.bs-info-card:hover {
  transform: translateX(10px);
  border-color: rgba(20, 114, 255, 0.3);
  box-shadow: 0 10px 20px rgba(20, 114, 255, 0.1);
}

.bs-icon {
  width: 50px;
  height: 50px;
  border-radius: 15px;
  background: rgba(20, 114, 255, 0.1);
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: #1472FF;
}

.bs-details h3 {
  font-size: 1.1rem;
  margin: 0 0 5px 0;
}

.bs-details p {
  margin: 0;
  color: #444;
  font-size: 0.95rem;
}

.bs-form .form-control {
  width: 100%;
  background: rgba(255, 255, 255, 0.6);
  border: 1px solid rgba(0, 0, 0, 0.06);
  border-radius: 16px;
  padding: 16px 16px 16px 48px;
  margin-bottom: 20px;
  font-family: 'Fredoka', sans-serif;
  font-size: 1rem;
  color: #111;
  transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
  box-sizing: border-box;
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.02), 0 2px 10px rgba(0, 0, 0, 0.02);
  backdrop-filter: blur(10px);
}

.bs-form .form-control::placeholder {
  color: #888;
  font-weight: 400;
}

.bs-form .form-control:focus {
  outline: none;
  border-color: #1472FF;
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.01), 0 8px 20px rgba(20, 114, 255, 0.15);
  background: #ffffff;
  transform: translateY(-2px);
}

.bs-input-wrapper {
  position: relative;
}

.bs-input-icon {
  position: absolute;
  left: 18px;
  top: 18px;
  color: #a1a1aa;
  font-size: 1.1rem;
  transition: color 0.4s ease;
  z-index: 10;
  pointer-events: none;
}

.bs-form .form-control:focus ~ .bs-input-icon,
.bs-form .form-control:focus + .bs-input-icon {
  color: #1472FF;
}

.bs-btn-submit {
  width: 100%;
  padding: 16px;
  background: linear-gradient(135deg, #111, #333);
  color: #fff;
  border: none;
  border-radius: 16px;
  font-family: 'Fredoka', sans-serif;
  font-size: 1.05rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.bs-btn-submit:hover {
  background: linear-gradient(135deg, #1472FF, #00f0ff);
  transform: translateY(-3px);
  box-shadow: 0 10px 25px rgba(20, 114, 255, 0.3);
}

@media (max-width: 768px) {
  .bs-content {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  .bs-container {
    max-height: 85vh;
    overflow-y: auto;
    padding: 20px 25px 30px;
    border-radius: 30px 30px 0 0;
  }
}
</style>

