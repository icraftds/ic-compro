<template>
  <div
    class="portal-viewport h-screen max-h-screen overflow-hidden flex flex-col justify-between items-center py-3 sm:py-5 px-3 sm:px-6 relative select-none"
  >
    <!-- Atmospheric Background Orbs -->
    <div class="portal-bg pointer-events-none" aria-hidden="true">
      <div class="ambient-orb orb-1"></div>
      <div class="ambient-orb orb-2"></div>
      <div class="portal-watermark">ECOSYSTEM</div>
    </div>

    <!-- ═══════════════════════════════════════════════════════════════════
         DESKTOP VIEW (MD+): SHAPE KOTAK ROUNDED BENTO GRID (100VH FIT)
         ═══════════════════════════════════════════════════════════════════ -->
    <div
      class="hidden md:flex flex-col justify-between flex-1 w-full max-w-[1040px] mx-auto relative z-10 py-1"
    >
      <!-- Desktop Header -->
      <header
        class="flex items-center justify-between pb-2.5 border-b border-white/60"
      >
        <div class="flex items-center gap-3.5">
          <div
            class="w-12 h-12 rounded-2xl bg-white shadow-sm border border-white flex items-center justify-center p-2 shrink-0"
          >
            <img
              src="/favicon.png"
              alt="iCraft.DS"
              class="w-full h-full object-contain"
            />
          </div>
          <div>
            <div class="flex items-center gap-2">
              <h1
                class="text-2xl font-bold text-slate-900 tracking-tight font-['Fredoka',sans-serif]"
              >
                iCraft<span class="text-[#1472FF]">.DS</span>
              </h1>
              <span
                class="w-4 h-4 rounded-full bg-[#1472FF] text-white text-[9px] flex items-center justify-center"
                title="Official Verified"
              >
                <i class="fa-solid fa-check"></i>
              </span>
            </div>
            <div
              class="text-[11px] font-bold uppercase tracking-wider text-[#1472FF]"
            >
              {{ settings.legalName || "PT. NIRMALA KREASI BERSAMA" }}
            </div>
          </div>
        </div>

        <div class="flex items-center gap-3">
          <span class="text-xs text-slate-500 font-medium">
            {{ settings.locationShort || "Bandung, Indonesia" }} • Crafting the
            Unseen
          </span>
          <NuxtLink
            to="/"
            data-track-key="portal::web-icraft"
            data-track-label="Web iCraft Digital Service"
            class="px-3.5 py-1.5 rounded-full bg-white/85 hover:bg-white border border-slate-200/80 text-xs font-bold text-slate-700 hover:text-[#1472FF] inline-flex items-center gap-1.5 transition-all shadow-xs"
          >
            <i class="fa-solid fa-cube text-[#1472FF]"></i>
            <span>Buka Web 3D</span>
          </NuxtLink>
        </div>
      </header>

      <!-- Desktop Bento Grid: Kotak Rounded -->
      <div class="my-auto py-3 space-y-3.5">
        <!-- Section Label 1 -->
        <div
          class="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-500"
        >
          <span>1. Ekosistem Platform &amp; Layanan iCraft</span>
          <div
            class="flex-1 h-[1px] bg-gradient-to-r from-slate-300/60 to-transparent"
          ></div>
        </div>

        <!-- Row 1: 4 Kotak Rounded Utama (Ekosistem) -->
        <div class="grid grid-cols-4 gap-3.5">
          <!-- Kotak 1: Web iCraft.DS -->
          <NuxtLink
            to="/"
            data-track-key="portal::web-icraft"
            data-track-label="Web iCraft Digital Service"
            class="kotak-card primary-kotak group flex flex-col justify-between p-4 rounded-2xl transition-all"
          >
            <div class="flex items-start justify-between gap-2">
              <div class="icon-sq icon-gradient-web">
                <i class="fa-solid fa-globe"></i>
              </div>
              <span
                class="px-2 py-0.5 rounded-full text-[9px] font-bold bg-[#1472FF]/10 text-[#1472FF]"
              >
                Web Utama
              </span>
            </div>
            <div class="mt-4">
              <div class="flex items-center justify-between gap-1">
                <h2
                  class="text-sm font-bold text-slate-900 group-hover:text-[#1472FF] transition-colors"
                >
                  Web iCraft.DS
                </h2>
                <i
                  class="fa-solid fa-arrow-right -rotate-45 text-xs text-slate-400 group-hover:text-[#1472FF] group-hover:rotate-0 transition-transform"
                ></i>
              </div>
              <p class="text-[11px] text-slate-500 leading-snug mt-1">
                Company profile interaktif &amp; portofolio 3D.
              </p>
            </div>
          </NuxtLink>

          <!-- Kotak 2: iC-Game Z -->
          <a
            :href="settings.gamezUrl || 'https://gamez.icraftds.id'"
            target="_blank"
            rel="noopener noreferrer"
            data-track-key="portal::ic-gamez"
            data-track-label="iC-Game Z (EdTech)"
            class="kotak-card group flex flex-col justify-between p-4 rounded-2xl transition-all"
          >
            <div class="flex items-start justify-between gap-2">
              <div class="icon-sq icon-gradient-gamez">
                <i class="fa-solid fa-gamepad"></i>
              </div>
              <span
                class="px-2 py-0.5 rounded-full text-[9px] font-bold bg-[#1472FF]/10 text-[#1472FF]"
              >
                EdTech
              </span>
            </div>
            <div class="mt-4">
              <div class="flex items-center justify-between gap-1">
                <h3
                  class="text-sm font-bold text-slate-900 group-hover:text-[#1472FF] transition-colors"
                >
                  iC-Game Z
                </h3>
                <i
                  class="fa-solid fa-up-right-from-square text-[10px] text-slate-400 group-hover:text-[#1472FF] transition-colors"
                ></i>
              </div>
              <p class="text-[11px] text-slate-500 leading-snug mt-1">
                Edukasi interaktif &amp; gamifikasi pembelajaran.
              </p>
            </div>
          </a>

          <!-- Kotak 3: iC-Market -->
          <a
            :href="settings.marketUrl || 'https://market.icraftds.id'"
            target="_blank"
            rel="noopener noreferrer"
            data-track-key="portal::ic-market"
            data-track-label="iC-Market (Marketplace)"
            class="kotak-card group flex flex-col justify-between p-4 rounded-2xl transition-all"
          >
            <div class="flex items-start justify-between gap-2">
              <div class="icon-sq icon-gradient-market">
                <i class="fa-solid fa-store"></i>
              </div>
              <span
                class="px-2 py-0.5 rounded-full text-[9px] font-bold bg-cyan-500/10 text-cyan-600"
              >
                Marketplace
              </span>
            </div>
            <div class="mt-4">
              <div class="flex items-center justify-between gap-1">
                <h3
                  class="text-sm font-bold text-slate-900 group-hover:text-[#1472FF] transition-colors"
                >
                  iC-Market
                </h3>
                <i
                  class="fa-solid fa-up-right-from-square text-[10px] text-slate-400 group-hover:text-[#1472FF] transition-colors"
                ></i>
              </div>
              <p class="text-[11px] text-slate-500 leading-snug mt-1">
                Aset digital, template &amp; lisensi perangkat lunak.
              </p>
            </div>
          </a>

          <!-- Kotak 4: iC-Internship -->
          <a
            :href="settings.internshipUrl || 'https://internship.icraftds.id'"
            target="_blank"
            rel="noopener noreferrer"
            data-track-key="portal::ic-internship"
            data-track-label="iC-Internship (Program)"
            class="kotak-card group flex flex-col justify-between p-4 rounded-2xl transition-all"
          >
            <div class="flex items-start justify-between gap-2">
              <div class="icon-sq icon-gradient-intern">
                <i class="fa-solid fa-graduation-cap"></i>
              </div>
              <span
                class="px-2 py-0.5 rounded-full text-[9px] font-bold bg-blue-700/10 text-blue-700"
              >
                Program
              </span>
            </div>
            <div class="mt-4">
              <div class="flex items-center justify-between gap-1">
                <h3
                  class="text-sm font-bold text-slate-900 group-hover:text-[#1472FF] transition-colors"
                >
                  iC-Internship
                </h3>
                <i
                  class="fa-solid fa-up-right-from-square text-[10px] text-slate-400 group-hover:text-[#1472FF] transition-colors"
                ></i>
              </div>
              <p class="text-[11px] text-slate-500 leading-snug mt-1">
                Inkubasi talenta riset &amp; magang software.
              </p>
            </div>
          </a>
        </div>

        <!-- Section Label 2 -->
        <div
          class="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-500 pt-1"
        >
          <span>2. Hotline Resmi &amp; Kanal Komunikasi</span>
          <div
            class="flex-1 h-[1px] bg-gradient-to-r from-slate-300/60 to-transparent"
          ></div>
        </div>

        <!-- Row 2: WhatsApp (Kotak Lebar) + 4 Kotak Sosial Media -->
        <div class="grid grid-cols-12 gap-3.5">
          <!-- Kotak WA: Span 4 -->
          <a
            :href="`https://wa.me/${settings.whatsappNumber || '6285174264123'}?text=Halo%20tim%20iCraft.DS,%20saya%20ingin%20berkonsultasi`"
            target="_blank"
            rel="noopener noreferrer"
            data-track-key="portal::whatsapp-hotline"
            data-track-label="WhatsApp Hotline"
            class="kotak-card wa-kotak col-span-4 group flex flex-col justify-between p-4 rounded-2xl transition-all"
          >
            <div class="flex items-center justify-between">
              <div class="icon-sq icon-gradient-wa">
                <i class="fa-brands fa-whatsapp"></i>
              </div>
              <span
                class="px-2 py-0.5 rounded-full text-[9px] font-bold bg-emerald-500/15 text-emerald-700 inline-flex items-center gap-1"
              >
                <span
                  class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"
                ></span>
                ONLINE
              </span>
            </div>
            <div class="mt-3">
              <div class="flex items-center justify-between">
                <h3
                  class="text-sm font-bold text-slate-900 group-hover:text-[#22c55e] transition-colors"
                >
                  WhatsApp Hotline
                </h3>
                <i
                  class="fa-solid fa-arrow-right -rotate-45 text-xs text-slate-400 group-hover:text-[#22c55e] transition-colors"
                ></i>
              </div>
              <p class="text-[11px] text-slate-500 leading-snug mt-0.5">
                {{ settings.phoneDisplay || "+62 851-7426-4123" }} • Konsultasi
                Proyek &amp; Hosting
              </p>
            </div>
          </a>

          <!-- Kotak Instagram: Span 2 -->
          <a
            :href="
              settings.instagramUrl || 'https://www.instagram.com/icraft.ds/'
            "
            target="_blank"
            rel="noopener noreferrer"
            data-track-key="portal::instagram"
            data-track-label="Instagram (@icraft.ds)"
            class="kotak-card col-span-2 group flex flex-col justify-between p-3.5 rounded-2xl transition-all text-center"
          >
            <div
              class="icon-sq icon-gradient-ig mx-auto group-hover:scale-110 transition-transform"
            >
              <i class="fa-brands fa-instagram"></i>
            </div>
            <div>
              <div
                class="text-xs font-bold text-slate-900 group-hover:text-[#e1306c] transition-colors"
              >
                Instagram
              </div>
              <div class="text-[10px] text-slate-400 truncate mt-0.5">
                @icraft.ds
              </div>
            </div>
          </a>

          <!-- Kotak TikTok: Span 2 -->
          <a
            :href="
              settings.tiktokUrl || 'https://www.tiktok.com/@icraft.ds'
            "
            target="_blank"
            rel="noopener noreferrer"
            data-track-key="portal::tiktok"
            data-track-label="TikTok (@icraft.ds)"
            class="kotak-card col-span-2 group flex flex-col justify-between p-3.5 rounded-2xl transition-all text-center"
          >
            <div
              class="icon-sq icon-gradient-tiktok mx-auto group-hover:scale-110 transition-transform"
            >
              <i class="fa-brands fa-tiktok"></i>
            </div>
            <div>
              <div
                class="text-xs font-bold text-slate-900 group-hover:text-slate-900 transition-colors"
              >
                TikTok
              </div>
              <div class="text-[10px] text-slate-400 truncate mt-0.5">
                @icraft.ds
              </div>
            </div>
          </a>

          <!-- Kotak LinkedIn: Span 2 -->
          <a
            :href="
              settings.linkedinUrl ||
              'https://www.linkedin.com/in/icraft-digital-service-3328b83b6'
            "
            target="_blank"
            rel="noopener noreferrer"
            data-track-key="portal::linkedin"
            data-track-label="LinkedIn Resmi"
            class="kotak-card col-span-2 group flex flex-col justify-between p-3.5 rounded-2xl transition-all text-center"
          >
            <div
              class="icon-sq icon-gradient-linkedin mx-auto group-hover:scale-110 transition-transform"
            >
              <i class="fa-brands fa-linkedin-in"></i>
            </div>
            <div>
              <div
                class="text-xs font-bold text-slate-900 group-hover:text-[#0a66c2] transition-colors"
              >
                LinkedIn
              </div>
              <div class="text-[10px] text-slate-400 truncate mt-0.5">
                iCraft.DS
              </div>
            </div>
          </a>

          <!-- Kotak Email: Span 2 -->
          <a
            :href="`mailto:${settings.email || 'icraft.digitals@gmail.com'}`"
            data-track-key="portal::email"
            data-track-label="Email Resmi"
            class="kotak-card col-span-2 group flex flex-col justify-between p-3.5 rounded-2xl transition-all text-center"
          >
            <div
              class="icon-sq icon-gradient-email mx-auto group-hover:scale-110 transition-transform"
            >
              <i class="fa-solid fa-envelope"></i>
            </div>
            <div>
              <div
                class="text-xs font-bold text-slate-900 group-hover:text-[#1472FF] transition-colors"
              >
                Email Resmi
              </div>
              <div class="text-[10px] text-slate-400 truncate mt-0.5">
                Kirim Pesan
              </div>
            </div>
          </a>
        </div>
      </div>

      <!-- Desktop Footer -->
      <footer
        class="pt-2 border-t border-white/60 flex items-center justify-between text-[11px] text-slate-500"
      >
        <div>
          &copy; {{ new Date().getFullYear() }}
          <strong class="text-slate-700 font-bold">iCraft.DS</strong> —
          {{ settings.legalName || "PT. Nirmala Kreasi Bersama" }}. Seluruh hak
          cipta dilindungi.
        </div>
        <div class="text-slate-400 font-medium">Digital Crafters Studio</div>
      </footer>
    </div>

    <!-- ═══════════════════════════════════════════════════════════════════
         MOBILE VIEW (<MD): CLASSIC COMPACT LINKTREE PILL STRIP (100VH FIT)
         ═══════════════════════════════════════════════════════════════════ -->
    <div
      class="flex md:hidden flex-col justify-between flex-1 w-full max-w-[420px] mx-auto relative z-10 py-1 gap-2"
    >
      <!-- Mobile Header -->
      <header class="text-center pt-0.5">
        <div
          class="inline-flex items-center justify-center p-1 rounded-2xl bg-gradient-to-tr from-[#1472FF]/40 to-[#00d2ff]/40 shadow-xs mb-1"
        >
          <div
            class="w-11 h-11 rounded-[12px] bg-white border border-white flex items-center justify-center p-1.5"
          >
            <img
              src="/favicon.png"
              alt="iCraft.DS"
              class="w-full h-full object-contain"
            />
          </div>
        </div>

        <div class="flex items-center justify-center gap-1.5">
          <h1
            class="text-lg font-bold text-slate-900 tracking-tight font-['Fredoka',sans-serif]"
          >
            iCraft<span class="text-[#1472FF]">.DS</span>
          </h1>
          <span
            class="w-3.5 h-3.5 rounded-full bg-[#1472FF] text-white text-[8px] flex items-center justify-center"
          >
            <i class="fa-solid fa-check"></i>
          </span>
        </div>

        <div
          class="text-[9px] font-bold uppercase tracking-wider text-[#1472FF]"
        >
          {{ settings.legalName || "PT. NIRMALA KREASI BERSAMA" }}
        </div>
      </header>

      <!-- Mobile Linktree Content -->
      <div class="flex flex-col gap-2">
        <!-- Social Media Buttons (Disimpan di Atas Sesuai Permintaan) -->
        <div class="grid grid-cols-4 gap-1.5 pb-0.5">
          <a
            :href="
              settings.instagramUrl ||
              'https://www.instagram.com/icraft.ds/'
            "
            target="_blank"
            rel="noopener noreferrer"
            data-track-key="portal::instagram"
            data-track-label="Instagram (@icraft.ds)"
            class="social-mini-btn group flex flex-col items-center justify-center py-2 rounded-xl"
            title="Instagram"
          >
            <div class="icon-sq-xs icon-gradient-ig mb-1">
              <i class="fa-brands fa-instagram"></i>
            </div>
            <span class="text-[8px] font-bold text-slate-600">Instagram</span>
          </a>
          <a
            :href="
              settings.tiktokUrl || 'https://www.tiktok.com/@icraft.ds'
            "
            target="_blank"
            rel="noopener noreferrer"
            data-track-key="portal::tiktok"
            data-track-label="TikTok (@icraft.ds)"
            class="social-mini-btn group flex flex-col items-center justify-center py-2 rounded-xl"
            title="TikTok"
          >
            <div class="icon-sq-xs icon-gradient-tiktok mb-1">
              <i class="fa-brands fa-tiktok"></i>
            </div>
            <span class="text-[8px] font-bold text-slate-600">TikTok</span>
          </a>
          <a
            :href="
              settings.linkedinUrl ||
              'https://www.linkedin.com/in/icraft-digital-service-3328b83b6'
            "
            target="_blank"
            rel="noopener noreferrer"
            data-track-key="portal::linkedin"
            data-track-label="LinkedIn Resmi"
            class="social-mini-btn group flex flex-col items-center justify-center py-2 rounded-xl"
            title="LinkedIn"
          >
            <div class="icon-sq-xs icon-gradient-linkedin mb-1">
              <i class="fa-brands fa-linkedin-in"></i>
            </div>
            <span class="text-[8px] font-bold text-slate-600">LinkedIn</span>
          </a>
          <a
            :href="`mailto:${settings.email || 'icraft.digitals@gmail.com'}`"
            data-track-key="portal::email"
            data-track-label="Email Resmi"
            class="social-mini-btn group flex flex-col items-center justify-center py-2 rounded-xl"
            title="Email Resmi"
          >
            <div class="icon-sq-xs icon-gradient-email mb-1">
              <i class="fa-solid fa-envelope"></i>
            </div>
            <span class="text-[8px] font-bold text-slate-600">Email</span>
          </a>
        </div>

        <!-- 1. Web iCraft -->
        <NuxtLink
          to="/"
          data-track-key="portal::web-icraft"
          data-track-label="Web iCraft Digital Service"
          class="linktree-pill primary-pill group flex items-center justify-between px-3.5 py-2.5 rounded-2xl"
        >
          <div class="flex items-center gap-3 min-w-0">
            <div class="icon-sq-sm icon-gradient-web">
              <i class="fa-solid fa-globe"></i>
            </div>
            <div class="min-w-0 text-left">
              <div
                class="text-xs font-bold text-slate-900 group-hover:text-[#1472FF] truncate"
              >
                Web iCraft Digital Service
              </div>
              <div class="text-[9px] text-slate-500 truncate">
                Company Profile &amp; Portofolio 3D
              </div>
            </div>
          </div>
          <i
            class="fa-solid fa-arrow-right -rotate-45 text-slate-400 group-hover:text-[#1472FF] text-xs shrink-0"
          ></i>
        </NuxtLink>

        <!-- 2. iC-Game Z -->
        <a
          :href="settings.gamezUrl || 'https://gamez.icraftds.id'"
          target="_blank"
          rel="noopener noreferrer"
          data-track-key="portal::ic-gamez"
          data-track-label="iC-Game Z (EdTech)"
          class="linktree-pill group flex items-center justify-between px-3.5 py-2.5 rounded-2xl"
        >
          <div class="flex items-center gap-3 min-w-0">
            <div class="icon-sq-sm icon-gradient-gamez">
              <i class="fa-solid fa-gamepad"></i>
            </div>
            <div class="min-w-0 text-left">
              <div class="flex items-center gap-1.5">
                <span
                  class="text-xs font-bold text-slate-900 group-hover:text-[#1472FF] truncate"
                  >iC-Game Z</span
                >
                <span
                  class="px-1.5 py-0.5 rounded text-[8px] font-bold bg-[#1472FF]/10 text-[#1472FF]"
                  >EdTech</span
                >
              </div>
              <div class="text-[9px] text-slate-500 truncate">
                Platform Edukasi &amp; Gamifikasi
              </div>
            </div>
          </div>
          <i
            class="fa-solid fa-up-right-from-square text-slate-400 group-hover:text-[#1472FF] text-[10px] shrink-0"
          ></i>
        </a>

        <!-- 3. iC-Market -->
        <a
          :href="settings.marketUrl || 'https://market.icraftds.id'"
          target="_blank"
          rel="noopener noreferrer"
          data-track-key="portal::ic-market"
          data-track-label="iC-Market (Marketplace)"
          class="linktree-pill group flex items-center justify-between px-3.5 py-2.5 rounded-2xl"
        >
          <div class="flex items-center gap-3 min-w-0">
            <div class="icon-sq-sm icon-gradient-market">
              <i class="fa-solid fa-store"></i>
            </div>
            <div class="min-w-0 text-left">
              <div class="flex items-center gap-1.5">
                <span
                  class="text-xs font-bold text-slate-900 group-hover:text-[#1472FF] truncate"
                  >iC-Market</span
                >
                <span
                  class="px-1.5 py-0.5 rounded text-[8px] font-bold bg-cyan-500/10 text-cyan-600"
                  >Market</span
                >
              </div>
              <div class="text-[9px] text-slate-500 truncate">
                Aset Digital &amp; Lisensi Kreatif
              </div>
            </div>
          </div>
          <i
            class="fa-solid fa-up-right-from-square text-slate-400 group-hover:text-[#1472FF] text-[10px] shrink-0"
          ></i>
        </a>

        <!-- 4. iC-Internship -->
        <a
          :href="settings.internshipUrl || 'https://internship.icraftds.id'"
          target="_blank"
          rel="noopener noreferrer"
          data-track-key="portal::ic-internship"
          data-track-label="iC-Internship (Program)"
          class="linktree-pill group flex items-center justify-between px-3.5 py-2.5 rounded-2xl"
        >
          <div class="flex items-center gap-3 min-w-0">
            <div class="icon-sq-sm icon-gradient-intern">
              <i class="fa-solid fa-graduation-cap"></i>
            </div>
            <div class="min-w-0 text-left">
              <div class="flex items-center gap-1.5">
                <span
                  class="text-xs font-bold text-slate-900 group-hover:text-[#1472FF] truncate"
                  >iC-Internship</span
                >
                <span
                  class="px-1.5 py-0.5 rounded text-[8px] font-bold bg-blue-700/10 text-blue-700"
                  >Program</span
                >
              </div>
              <div class="text-[9px] text-slate-500 truncate">
                Inkubasi Talenta &amp; Magang Software
              </div>
            </div>
          </div>
          <i
            class="fa-solid fa-up-right-from-square text-slate-400 group-hover:text-[#1472FF] text-[10px] shrink-0"
          ></i>
        </a>

        <!-- 5. WhatsApp Hotline -->
        <a
          :href="`https://wa.me/${settings.whatsappNumber || '6285174264123'}?text=Halo%20tim%20iCraft.DS,%20saya%20ingin%20berkonsultasi`"
          target="_blank"
          rel="noopener noreferrer"
          data-track-key="portal::whatsapp-hotline"
          data-track-label="WhatsApp Hotline"
          class="linktree-pill wa-pill group flex items-center justify-between px-3.5 py-2.5 rounded-2xl"
        >
          <div class="flex items-center gap-3 min-w-0">
            <div class="icon-sq-sm icon-gradient-wa">
              <i class="fa-brands fa-whatsapp"></i>
            </div>
            <div class="min-w-0 text-left">
              <div class="flex items-center gap-1.5">
                <span
                  class="text-xs font-bold text-slate-900 group-hover:text-[#22c55e] truncate"
                  >WhatsApp Hotline</span
                >
                <span
                  class="w-1.5 h-1.5 rounded-full bg-[#22c55e] animate-pulse"
                ></span>
              </div>
              <div class="text-[9px] text-slate-500 truncate">
                {{ settings.phoneDisplay || "+62 851-7426-4123" }} • Fast
                Response
              </div>
            </div>
          </div>
          <i
            class="fa-solid fa-paper-plane text-slate-400 group-hover:text-[#22c55e] text-[10px] shrink-0"
          ></i>
        </a>
      </div>

      <!-- Mobile Footer -->
      <footer class="text-center pb-0.5">
        <div class="text-[9px] text-slate-500">
          &copy; {{ new Date().getFullYear() }}
          <strong class="text-slate-700">iCraft.DS</strong> —
          {{ settings.legalName || "PT. Nirmala Kreasi Bersama" }}
        </div>
      </footer>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: false,
});

usePageSeo({
  title: "Portal Ekosistem — iCraft.DS",
  description:
    "Portal ekosistem iCraft.DS: akses iC Game-Z, iC Market, Internship, dan layanan digital iCraft dalam satu tempat.",
});

const { settings } = useCms();
</script>

<style scoped>
.portal-viewport {
  background: linear-gradient(180deg, #d3e5f7 0%, #e1eef9 40%, #edf4fc 100%);
  font-family:
    "Plus Jakarta Sans",
    -apple-system,
    BlinkMacSystemFont,
    sans-serif;
}

.portal-bg {
  position: absolute;
  inset: 0;
  overflow: hidden;
  z-index: 0;
}

.ambient-orb {
  position: absolute;
  border-radius: 50%;
}

.orb-1 {
  width: 500px;
  height: 500px;
  top: -150px;
  left: 50%;
  transform: translateX(-50%);
  background: radial-gradient(
    circle,
    rgba(0, 210, 255, 0.22) 0%,
    rgba(20, 114, 255, 0.08) 60%,
    transparent 70%
  );
}

.orb-2 {
  width: 480px;
  height: 480px;
  bottom: -150px;
  right: -80px;
  background: radial-gradient(
    circle,
    rgba(20, 114, 255, 0.16) 0%,
    transparent 70%
  );
}

.portal-watermark {
  position: absolute;
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(3.2rem, 11vw, 8rem);
  letter-spacing: 0.08em;
  color: rgba(255, 255, 255, 0.6);
  white-space: nowrap;
  pointer-events: none;
}

/* ─────────────────────────────────────────────────────────────────
   ICON SQUARE CONTAINERS & GRADIENT PRESETS (Direct CSS - Guaranteed)
   ───────────────────────────────────────────────────────────────── */
.icon-sq {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  color: #ffffff;
  flex-shrink: 0;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
}

.icon-sq-sm {
  width: 32px;
  height: 32px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.85rem;
  color: #ffffff;
  flex-shrink: 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.icon-sq-xs {
  width: 26px;
  height: 26px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  color: #ffffff;
  flex-shrink: 0;
}

.icon-gradient-web {
  background: linear-gradient(135deg, #1472ff 0%, #00d2ff 100%);
}

.icon-gradient-gamez {
  background: linear-gradient(135deg, #0284c7 0%, #6366f1 100%);
}

.icon-gradient-market {
  background: linear-gradient(135deg, #06b6d4 0%, #2563eb 100%);
}

.icon-gradient-intern {
  background: linear-gradient(135deg, #1d4ed8 0%, #0f172a 100%);
}

.icon-gradient-wa {
  background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%);
}

.icon-gradient-ig {
  background: linear-gradient(
    135deg,
    #f09433 0%,
    #e6683c 25%,
    #dc2743 50%,
    #cc2366 75%,
    #bc1888 100%
  );
}

.icon-gradient-tiktok {
  background: #0f172a;
}

.icon-gradient-linkedin {
  background: #0a66c2;
}

.icon-gradient-email {
  background: #1472ff;
}

/* ─────────────────────────────────────────────────────────────────
   DESKTOP: KOTAK ROUNDED SHAPE STYLING
   ───────────────────────────────────────────────────────────────── */
.kotak-card {
  background: rgba(255, 255, 255, 0.84);
  border: 1px solid rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  box-shadow: 0 10px 24px rgba(15, 35, 75, 0.05);
  text-decoration: none;
  min-height: 128px;
}

.kotak-card:hover {
  background: #ffffff;
  border-color: rgba(20, 114, 255, 0.35);
  transform: translateY(-3px);
  box-shadow: 0 16px 36px rgba(20, 114, 255, 0.12);
}

.primary-kotak {
  background: linear-gradient(
    145deg,
    rgba(255, 255, 255, 0.95) 0%,
    rgba(235, 246, 255, 0.9) 100%
  );
  border-color: rgba(20, 114, 255, 0.25);
}

.wa-kotak {
  background: linear-gradient(
    145deg,
    rgba(255, 255, 255, 0.95) 0%,
    rgba(240, 253, 244, 0.9) 100%
  );
  border-color: rgba(34, 197, 94, 0.25);
}

/* ─────────────────────────────────────────────────────────────────
   MOBILE: LINKTREE PILL STRIP STYLING
   ───────────────────────────────────────────────────────────────── */
.linktree-pill {
  background: rgba(255, 255, 255, 0.84);
  border: 1px solid rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  box-shadow: 0 4px 16px rgba(15, 35, 75, 0.04);
  text-decoration: none;
  transition: all 0.2s ease;
}

.linktree-pill:active {
  transform: scale(0.98);
}

.primary-pill {
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.95) 0%,
    rgba(235, 246, 255, 0.92) 100%
  );
  border-color: rgba(20, 114, 255, 0.25);
}

.wa-pill {
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.95) 0%,
    rgba(240, 253, 244, 0.92) 100%
  );
  border-color: rgba(34, 197, 94, 0.25);
}

.social-mini-btn {
  background: rgba(255, 255, 255, 0.78);
  border: 1px solid rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(12px);
  text-decoration: none;
  transition: all 0.2s ease;
  box-shadow: 0 2px 8px rgba(15, 35, 75, 0.03);
}

.social-mini-btn:active {
  transform: scale(0.96);
}
</style>
