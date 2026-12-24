<script setup lang="ts">
import { adminLoginDestination, type AdminSessionUser } from '#shared/admin-routing'

definePageMeta({ layout: false })

usePageSeo({
  title: 'Masuk CMS — iCraft Digital Service',
  description: 'Halaman masuk panel iCraft Digital Service.',
  noindex: true
})

const route = useRoute()
const adminUser = useState<AdminSessionUser | null>('admin-user', () => null)
const email = ref('')
const password = ref('')
const showPassword = ref(false)
const loading = ref(false)
const errorMsg = ref('')

onMounted(async () => {
  try {
    const res = await $fetch<{ user: AdminSessionUser | null }>('/api/auth/me')
    if (res.user && !loading.value) {
      adminUser.value = res.user
      await navigateTo(adminLoginDestination(route.query.lanjut), { replace: true })
    }
  } catch {
    // The form remains available when the session check fails.
  }
})

async function handleLogin() {
  if (loading.value) return
  errorMsg.value = ''
  loading.value = true
  try {
    const { user } = await $fetch<{ user: AdminSessionUser }>('/api/auth/login', {
      method: 'POST',
      body: { email: email.value, password: password.value }
    })
    adminUser.value = user
    await navigateTo(adminLoginDestination(route.query.lanjut), { replace: true })
  } catch (error: any) {
    errorMsg.value = error?.data?.statusMessage || 'Gagal masuk. Silakan coba lagi.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <main class="login-page">
    <section class="login-card" aria-labelledby="login-title">
      <div class="login-brand"><img src="/favicon.png" width="40" height="40" alt="" /> iCraft Digital Service</div>
      <h1 id="login-title">Masuk ke CMS</h1>
      <p>Gunakan akun administrator Anda.</p>

      <p v-if="errorMsg" class="login-error" role="alert">{{ errorMsg }}</p>
      <form @submit.prevent="handleLogin" :aria-busy="loading">
        <fieldset :disabled="loading">
          <label for="login-email">Email</label>
          <input id="login-email" v-model.trim="email" type="email" required autocomplete="username" />

          <label for="login-password">Kata sandi</label>
          <div class="login-password">
            <input id="login-password" v-model="password" :type="showPassword ? 'text' : 'password'" required autocomplete="current-password" />
            <button type="button" :aria-label="showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'" @click="showPassword = !showPassword">
              <i :class="showPassword ? 'fa-regular fa-eye-slash' : 'fa-regular fa-eye'" aria-hidden="true"></i>
            </button>
          </div>

          <button type="submit" class="login-submit">
            <i v-if="loading" class="fa-solid fa-circle-notch fa-spin" aria-hidden="true"></i>
            {{ loading ? 'Memverifikasi…' : 'Masuk' }}
          </button>
        </fieldset>
      </form>

      <NuxtLink to="/" :inert="loading" class="login-back"><i class="fa-solid fa-arrow-left" aria-hidden="true"></i> Kembali ke beranda</NuxtLink>
    </section>
  </main>
</template>

<style scoped>
.login-page { min-height: 100svh; display: grid; place-items: center; padding: clamp(1rem, 5vw, 3rem); background: radial-gradient(circle at 17% 18%, #b9e2fa, transparent 36rem), linear-gradient(145deg, #d2e4f6, #f1f7fd); color: #162239; }
.login-card { width: min(100%, 28rem); border: 1px solid #fff; border-radius: 1.45rem; background: #ffffffd9; padding: clamp(1.3rem, 5vw, 2.4rem); box-shadow: 0 12px 40px #1f396811; }
.login-brand { display: flex; align-items: center; gap: .6rem; color: #174fc9; font-size: .88rem; font-weight: 750; margin-bottom: 1.4rem; }
.login-card h1 { font-size: clamp(1.8rem, 6vw, 2.35rem); line-height: 1.1; letter-spacing: -.045em; font-weight: 750; }
.login-card p { margin-top: .55rem; color: #4a5a72; font-size: .9rem; }
.login-card form { margin-block: 1.5rem 1.2rem; }
.login-card fieldset { min-width: 0; display: grid; gap: .5rem; }
.login-card label { font-weight: 700; font-size: .86rem; }
.login-card input { width: 100%; margin-bottom: .55rem; min-height: 2.85rem; padding: .6rem .8rem; border: 1px solid #acbcd1; border-radius: .65rem; font-size: 1rem; }
.login-password { position: relative; }
.login-password input { padding-right: 3rem; }
.login-password button { position: absolute; top: 0; right: 0; width: 2.85rem; height: 2.85rem; cursor: pointer; color: #4a5a72; }
.login-submit { min-height: 2.85rem; background: #174fc9; color: white; border-radius: .65rem; font-weight: 750; cursor: pointer; }
.login-submit:hover { background: #123f9e; }
.login-card button:disabled { opacity: .66; cursor: wait; }
.login-back { display: inline-flex; align-items: center; gap: .55rem; min-height: 2.5rem; font-size: .86rem; font-weight: 700; color: #174fc9; }
.login-card .login-error { border-radius: .6rem; padding: .65rem .8rem; background: #fff0ee; color: #a62a24; }
</style>
