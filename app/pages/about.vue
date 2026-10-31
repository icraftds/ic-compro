<template>
  <div class="about-page-wrapper">
    <HomeAboutSection :standalone="true" @open-contact="openWhatsApp" />
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'subpage'
})

useHead({
  title: 'Tentang Kami — iCraft Digital Crafters'
})

function openWhatsApp() {
  if (typeof window !== 'undefined') {
    window.open('https://wa.me/6285174264123', '_blank', 'noopener,noreferrer')
  }
}
</script>

<style scoped>
.about-page-wrapper :deep(.gradient-bridge) {
  height: 60px;
}
</style>
