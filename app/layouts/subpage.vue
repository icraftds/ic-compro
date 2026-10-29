<template>
  <div class="subpage-layout min-h-screen overflow-x-hidden text-[var(--text-dark)]">
    <!-- Fixed Background with Orbs & Isometric Grid -->
    <div class="fixed-bg">
      <div class="orb orb-1"></div>
      <div class="orb orb-2"></div>
      <div class="orb orb-3"></div>
      <div class="grid-bg"></div>
    </div>

    <!-- Top Back Navigation -->
    <nav class="nav-bar px-5 py-4 md:px-10 md:py-5">
      <NuxtLink to="/" class="nav-btn">
        <i class="fa-solid fa-arrow-left"></i> Kembali
      </NuxtLink>
    </nav>

    <!-- Page Content -->
    <slot />
  </div>
</template>

<style scoped>
.fixed-bg {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: -1;
  overflow: hidden;
  background-color: #ffffff;
}

.orb {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  will-change: transform;
  animation: float 20s infinite alternate ease-in-out;
}

/* Soft radial gradients instead of expensive filter: blur(150px) for 60fps performance */
.orb-1 {
  width: 750px;
  height: 750px;
  background: radial-gradient(circle, rgba(20, 114, 255, 0.22) 0%, rgba(20, 114, 255, 0) 70%);
  top: -250px;
  left: -250px;
}

.orb-2 {
  width: 700px;
  height: 700px;
  background: radial-gradient(circle, rgba(0, 240, 255, 0.22) 0%, rgba(0, 240, 255, 0) 70%);
  bottom: -250px;
  right: -250px;
  animation-delay: -5s;
}

.orb-3 {
  width: 650px;
  height: 650px;
  background: radial-gradient(circle, rgba(11, 87, 208, 0.16) 0%, rgba(11, 87, 208, 0) 70%);
  top: 25%;
  left: 30%;
  animation-delay: -10s;
}

@keyframes float {
  0% {
    transform: translate3d(0, 0, 0) scale(1);
  }
  100% {
    transform: translate3d(50px, 80px, 0) scale(1.15);
  }
}

.grid-bg {
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background-image:
    linear-gradient(to right, rgba(20, 114, 255, 0.07) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(20, 114, 255, 0.07) 1px, transparent 1px);
  background-size: 60px 60px;
  transform: rotateX(60deg) rotateZ(25deg);
  transform-origin: center;
}

.nav-bar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  box-sizing: border-box;
  z-index: 1000;
  display: flex;
  justify-content: space-between;
  pointer-events: none;
}

.nav-btn {
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 12px 24px;
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 999px;
  color: var(--text-dark);
  text-decoration: none;
  font-weight: 600;
  font-family: 'Fredoka', sans-serif;
  font-size: 16px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
}

.nav-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 25px rgba(0, 240, 255, 0.15);
  color: var(--primary-dark);
  border-color: var(--primary);
}
</style>

