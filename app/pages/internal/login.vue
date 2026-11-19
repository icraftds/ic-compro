<template>
  <div class="admin-login-page min-h-screen w-full flex items-center justify-center p-5 relative overflow-hidden">
    <!-- Atmospheric Background Orbs -->
    <div class="ambient-orb orb-1"></div>
    <div class="ambient-orb orb-2"></div>
    <div class="ambient-orb orb-3"></div>

    <div class="login-glass-card relative z-10 w-full max-w-[440px] p-8 sm:p-10">
      <!-- Top Brand Header -->
      <div class="flex flex-col items-center text-center mb-8">
        <div class="w-14 h-14 rounded-2xl bg-white shadow-md border border-white flex items-center justify-center p-2.5 mb-4">
          <img src="/favicon.png" alt="iCraft.DS" class="w-full h-full object-contain" />
        </div>
        <span class="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-[#1472FF]/10 text-[#1472FF] mb-2">
          iCraft.DS Internal Control
        </span>
        <h1 class="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight font-['Fredoka',sans-serif]">
          Internal <span class="text-[#1472FF]">Portal</span>
        </h1>
        <p class="text-xs sm:text-sm text-slate-500 mt-1.5">
          Masuk untuk mengelola seluruh konten Company Profile PT. Nirmala Kreasi Bersama secara dinamis.
        </p>
      </div>

      <!-- Error Alert -->
      <div
        v-if="errorMsg"
        class="mb-5 p-3.5 rounded-2xl bg-red-500/10 border border-red-500/25 text-red-600 text-xs font-semibold flex items-center gap-2.5"
      >
        <i class="fa-solid fa-circle-exclamation text-sm shrink-0"></i>
        <span>{{ errorMsg }}</span>
      </div>

      <form class="space-y-4" @submit.prevent="handleLogin">
        <div>
          <label class="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Email Internal Administrator
          </label>
          <div class="relative">
            <i class="fa-regular fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm"></i>
            <input
              v-model="email"
              type="email"
              required
              autocomplete="username"
              placeholder="admin@icraftds.id"
              class="admin-input pl-10"
            />
          </div>
        </div>

        <div>
          <label class="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Password
          </label>
          <div class="relative">
            <i class="fa-solid fa-lock absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm"></i>
            <input
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              required
              autocomplete="current-password"
              placeholder="••••••••••••"
              class="admin-input pl-10 pr-10"
            />
            <button
              type="button"
              class="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 text-xs"
              @click="showPassword = !showPassword"
            >
              <i :class="showPassword ? 'fa-regular fa-eye-slash' : 'fa-regular fa-eye'"></i>
            </button>
          </div>
        </div>

        <button
          type="submit"
          :disabled="loading"
          class="w-full py-3.5 px-6 rounded-2xl bg-[#1472FF] hover:bg-[#0f5ed6] text-white font-semibold text-sm shadow-lg shadow-[#1472FF]/25 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 mt-2"
        >
          <i v-if="loading" class="fa-solid fa-circle-notch fa-spin text-xs"></i>
          <span>{{ loading ? 'Memverifikasi Akses...' : 'Masuk ke Portal Internal' }}</span>
          <i v-if="!loading" class="fa-solid fa-arrow-right text-xs"></i>
        </button>
      </form>

      <div class="mt-7 pt-5 border-t border-slate-200/70 flex items-center justify-between text-xs text-slate-500">
        <NuxtLink to="/" class="hover:text-[#1472FF] font-medium inline-flex items-center gap-1.5 transition-colors">
          <i class="fa-solid fa-arrow-left text-[10px]"></i>
          <span>Kembali ke Website Utama</span>
        </NuxtLink>
        <span class="font-mono text-[11px] text-slate-400">iCraft.DS Internal v2.0</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

definePageMeta({
  layout: false
})

usePageSeo({
  title: 'Login Internal — iCraft.DS CMS',
  description: 'Login panel internal iCraft.DS.',
  noindex: true
})

const email = ref('')
const password = ref('')
const showPassword = ref(false)
const loading = ref(false)
const errorMsg = ref('')

onMounted(async () => {
  try {
    const res = await $fetch<{ authenticated: boolean }>('/api/auth/me')
    if (res?.authenticated) {
      await navigateTo('/internal')
    }
  } catch {
    // ignore
  }
})

async function handleLogin() {
  errorMsg.value = ''
  loading.value = true
  try {
    await $fetch('/api/auth/login', {
      method: 'POST',
      body: {
        email: email.value,
        password: password.value
      }
    })
    await navigateTo('/internal')
  } catch (err: any) {
    errorMsg.value = err?.data?.statusMessage || 'Gagal masuk. Periksa kembali email dan password Anda.'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.admin-login-page {
  background: linear-gradient(145deg, #d2e4f6 0%, #e5f0fa 50%, #f1f7fd 100%);
  font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
}

.ambient-orb {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}

.orb-1 {
  width: 520px;
  height: 520px;
  top: -120px;
  left: -100px;
  background: radial-gradient(circle, rgba(0, 210, 255, 0.28) 0%, transparent 70%);
}

.orb-2 {
  width: 600px;
  height: 600px;
  bottom: -180px;
  right: -120px;
  background: radial-gradient(circle, rgba(20, 114, 255, 0.24) 0%, transparent 70%);
}

.orb-3 {
  width: 380px;
  height: 380px;
  top: 40%;
  left: 55%;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.85) 0%, transparent 70%);
}

.login-glass-card {
  border-radius: 32px;
  background: rgba(255, 255, 255, 0.82);
  border: 1px solid rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  box-shadow:
    0 24px 60px rgba(15, 40, 85, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.95);
}

.admin-input {
  width: 100%;
  padding-top: 12px;
  padding-bottom: 12px;
  padding-right: 14px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(203, 213, 225, 0.85);
  font-size: 0.875rem;
  color: #0f172a;
  transition: all 0.2s ease;
}

.admin-input:focus {
  outline: none;
  border-color: #1472FF;
  background: #ffffff;
  box-shadow: 0 0 0 4px rgba(20, 114, 255, 0.12);
}
</style>

