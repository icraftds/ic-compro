<template>
  <div class="subpage-layout min-h-screen overflow-x-hidden text-slate-900 relative">
    <!-- Atmospheric Ice-Blue & Diffused Aurora Background (Bluebird Concept) -->
    <div class="fixed-bg">
      <div class="orb orb-1"></div>
      <div class="orb orb-2"></div>
      <div class="orb orb-3"></div>
      <div class="mist-overlay"></div>
    </div>

    <!-- Floating Frosted Glass Navigation Bar -->
    <nav class="nav-bar px-5 py-4 md:px-10 md:py-6">
      <NuxtLink to="/" class="nav-btn">
        <span class="nav-back-circle">
          <i class="fa-solid fa-arrow-left text-xs"></i>
        </span>
        <span>Kembali ke 3D Space</span>
      </NuxtLink>

      <div class="hidden md:flex items-center gap-2 glass-nav-pills px-2 py-1.5 rounded-full">
        <NuxtLink to="/#about" class="nav-link-pill">About</NuxtLink>
        <NuxtLink to="/pricing" class="nav-link-pill" active-class="active-pill">Hosting Pricing</NuxtLink>
        <NuxtLink to="/portfolio" class="nav-link-pill" active-class="active-pill">Portfolio</NuxtLink>
        <NuxtLink to="/buyuscoffee" class="nav-link-pill" active-class="active-pill">Buy Us Coffee</NuxtLink>
      </div>

      <a
        :href="`https://wa.me/${settings.whatsappNumber || '6285174264123'}`"
        target="_blank"
        rel="noopener noreferrer"
        class="nav-cta-pill hidden sm:inline-flex"
        data-track-label="Navbar: Contact Us (WhatsApp)"
      >
        <span>Contact Us</span>
      </a>
    </nav>

    <!-- Page Content -->
    <slot />
  </div>
</template>

<script setup lang="ts">
const { settings } = useCms()
</script>

<style scoped>
.fixed-bg {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: -1;
  overflow: hidden;
  background: linear-gradient(180deg, #cce0f4 0%, #dbeaf8 38%, #e9f2fb 75%, #f4f8fd 100%);
}

.orb {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  will-change: transform;
  animation: floatOrb 22s infinite alternate ease-in-out;
}

.orb-1 {
  width: 820px;
  height: 820px;
  background: radial-gradient(circle, rgba(0, 210, 255, 0.25) 0%, rgba(20, 114, 255, 0.08) 50%, transparent 70%);
  top: -260px;
  left: -200px;
}

.orb-2 {
  width: 760px;
  height: 760px;
  background: radial-gradient(circle, rgba(20, 114, 255, 0.22) 0%, rgba(56, 189, 248, 0.08) 50%, transparent 70%);
  bottom: -260px;
  right: -180px;
  animation-delay: -6s;
}

.orb-3 {
  width: 680px;
  height: 680px;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.85) 0%, rgba(255, 255, 255, 0) 70%);
  top: 18%;
  left: 32%;
  animation-delay: -11s;
}

.mist-overlay {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(to right, rgba(255, 255, 255, 0.22) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.22) 1px, transparent 1px);
  background-size: 64px 64px;
  mask-image: radial-gradient(circle at center, rgba(0, 0, 0, 0.5) 0%, transparent 80%);
}

@keyframes floatOrb {
  0% {
    transform: translate3d(0, 0, 0) scale(1);
  }
  100% {
    transform: translate3d(45px, 65px, 0) scale(1.12);
  }
}

.nav-bar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  box-sizing: border-box;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: space-between;
  pointer-events: none;
}

.nav-btn {
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 7px 18px 7px 8px;
  background: rgba(255, 255, 255, 0.55);
  border: 1px solid rgba(255, 255, 255, 0.88);
  border-radius: 999px;
  color: #0f172a;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.88rem;
  box-shadow: 0 10px 28px rgba(15, 40, 80, 0.07);
  transition: all 0.25s ease;
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
}

.nav-back-circle {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: #ffffff;
  color: #1472FF;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 8px rgba(20, 114, 255, 0.15);
}

.nav-btn:hover {
  transform: translateY(-2px);
  background: rgba(255, 255, 255, 0.85);
  box-shadow: 0 14px 32px rgba(20, 114, 255, 0.15);
}

.glass-nav-pills {
  pointer-events: auto;
  background: rgba(255, 255, 255, 0.42);
  border: 1px solid rgba(255, 255, 255, 0.82);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  box-shadow: 0 10px 30px rgba(15, 40, 80, 0.06);
}

.nav-link-pill {
  padding: 7px 16px;
  border-radius: 999px;
  font-size: 0.84rem;
  font-weight: 600;
  color: #334155;
  text-decoration: none;
  transition: all 0.2s ease;
}

.nav-link-pill:hover {
  color: #0f172a;
  background: rgba(255, 255, 255, 0.55);
}

.active-pill {
  background: #ffffff !important;
  color: #1472FF !important;
  box-shadow: 0 4px 12px rgba(20, 114, 255, 0.12);
}

.nav-cta-pill {
  pointer-events: auto;
  padding: 9px 22px;
  border-radius: 999px;
  background: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.95);
  color: #0f172a;
  font-size: 0.85rem;
  font-weight: 600;
  text-decoration: none;
  box-shadow: 0 8px 24px rgba(15, 40, 80, 0.08);
  transition: all 0.25s ease;
}

.nav-cta-pill:hover {
  transform: translateY(-2px);
  color: #1472FF;
  box-shadow: 0 12px 28px rgba(20, 114, 255, 0.16);
}
</style>
