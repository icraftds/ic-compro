<script setup lang="ts">
const activeSheet = ref<'clients' | 'contact' | null>(null)
const hasOpenedClients = ref(false)
const hasOpenedContact = ref(false)
const route = useRoute()

function openClients() {
  hasOpenedClients.value = true
  activeSheet.value = 'clients'
}

function openContact() {
  hasOpenedContact.value = true
  activeSheet.value = 'contact'
}

function closeSheet() {
  activeSheet.value = null
}

watch(() => route.path, closeSheet)
</script>

<template>
  <div class="subpage-layout" @keydown.esc="closeSheet">
    <HomeIsometricScene docked-only @open-clients="openClients" @open-contact="openContact" />
    <main id="main-content">
      <slot />
    </main>
    <LazyHomeClientsSheet v-if="hasOpenedClients" :open="activeSheet === 'clients'" @close="closeSheet" />
    <LazyHomeContactSheet v-if="hasOpenedContact" :open="activeSheet === 'contact'" @close="closeSheet" />
  </div>
</template>

<style scoped>
.subpage-layout {
  min-height: 100vh;
  overflow-x: clip;
  background:
    radial-gradient(ellipse at 15% 6rem, #b9e5fb 0, transparent 40rem),
    radial-gradient(ellipse at 90% 18rem, #c9ddf7 0, transparent 42rem),
    linear-gradient(180deg, #d2e5f8 0%, #edf5fc 38rem, #f4f8fd 100%);
  color: #0f172a;
  font-family: Fredoka, system-ui, sans-serif;
}

.subpage-layout :deep(section[id]), .subpage-layout :deep(article[id]) { scroll-margin-top: 8rem; }
.subpage-layout :deep(a:focus-visible), .subpage-layout :deep(button:focus-visible) { outline: 2px solid #176adc; outline-offset: 3px; }

@media (max-width: 767px) {
  .subpage-layout :deep(section[id]), .subpage-layout :deep(article[id]) { scroll-margin-top: 7rem; }
}
</style>
