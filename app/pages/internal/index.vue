<template>
  <div class="admin-shell min-h-screen flex flex-col lg:flex-row bg-[#eef5fc] text-slate-800">
    <!-- Toast Notification -->
    <Transition name="toast-fade">
      <div
        v-if="toast.visible"
        class="fixed top-5 right-5 z-[9999] px-5 py-3.5 rounded-2xl shadow-xl border flex items-center gap-3 text-xs sm:text-sm font-semibold backdrop-blur-xl"
        :class="
          toast.type === 'error'
            ? 'bg-red-600/95 text-white border-red-400'
            : 'bg-slate-900/95 text-white border-slate-700'
        "
      >
        <i
          :class="
            toast.type === 'error'
              ? 'fa-solid fa-circle-exclamation text-red-300'
              : 'fa-solid fa-circle-check text-[#00d2ff]'
          "
        ></i>
        <span>{{ toast.message }}</span>
      </div>
    </Transition>

    <!-- ═══════════════════════════════════════════════════════════════════
         LEFT SIDEBAR NAVIGATION
         ═══════════════════════════════════════════════════════════════════ -->
    <aside class="w-full lg:w-[280px] shrink-0 bg-white/85 backdrop-blur-xl border-b lg:border-b-0 lg:border-r border-slate-200/80 flex flex-col justify-between lg:sticky lg:top-0 lg:h-screen z-30">
      <div>
        <!-- Brand Header -->
        <div class="p-5 lg:p-6 border-b border-slate-200/70 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-[#eef5fc] border border-slate-200/80 flex items-center justify-center p-1.5 shadow-xs">
              <img src="/favicon.png" alt="iCraft.DS" class="w-full h-full object-contain" />
            </div>
            <div>
              <div class="text-lg font-bold text-slate-900 leading-none font-['Fredoka',sans-serif]">
                iCraft<span class="text-[#1472FF]">.DS</span>
              </div>
              <div class="text-[10px] font-bold uppercase tracking-widest text-[#1472FF] mt-1">
                Internal CMS Panel
              </div>
            </div>
          </div>

          <button
            type="button"
            class="lg:hidden p-2 rounded-xl bg-slate-100 text-slate-700"
            @click="mobileMenuOpen = !mobileMenuOpen"
          >
            <i :class="mobileMenuOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'"></i>
          </button>
        </div>

        <!-- Navigation Menu -->
        <nav
          class="p-3.5 space-y-1 overflow-y-auto max-h-[calc(100vh-190px)]"
          :class="{ 'hidden lg:block': !mobileMenuOpen }"
        >
          <button
            v-for="tab in navTabs"
            :key="tab.id"
            type="button"
            class="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-[13px] font-semibold transition-all cursor-pointer"
            :class="
              activeTab === tab.id
                ? 'bg-[#1472FF] text-white shadow-md shadow-[#1472FF]/25'
                : 'text-slate-600 hover:bg-slate-100/90 hover:text-slate-900'
            "
            @click="selectTab(tab.id)"
          >
            <div class="flex items-center gap-3">
              <i :class="[tab.icon, 'w-4 text-center']"></i>
              <span>{{ tab.label }}</span>
            </div>
            <span
              v-if="tab.badge !== undefined && tab.badge > 0"
              class="px-2 py-0.5 rounded-full text-[10px] font-bold"
              :class="
                activeTab === tab.id
                  ? 'bg-white/25 text-white'
                  : tab.id === 'messages'
                    ? 'bg-red-500 text-white'
                    : 'bg-slate-200/80 text-slate-700'
              "
            >
              {{ tab.badge }}
            </span>
          </button>
        </nav>
      </div>

      <!-- Sidebar Footer: User & Quick Actions -->
      <div class="p-4 border-t border-slate-200/70 space-y-2.5" :class="{ 'hidden lg:block': !mobileMenuOpen }">
        <div class="px-3 py-2 rounded-xl bg-slate-100/80 flex items-center gap-2.5">
          <div class="w-8 h-8 rounded-lg bg-[#1472FF] text-white font-bold text-xs flex items-center justify-center shrink-0">
            {{ adminUser?.name?.slice(0, 2).toUpperCase() || 'AD' }}
          </div>
          <div class="min-w-0 flex-1">
            <div class="text-xs font-bold text-slate-900 truncate">{{ adminUser?.name || 'Administrator' }}</div>
            <div class="text-[11px] text-slate-500 truncate">{{ adminUser?.email || 'admin@icraftds.id' }}</div>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-2">
          <NuxtLink
            to="/"
            target="_blank"
            class="px-3 py-2 rounded-xl bg-white border border-slate-200/90 hover:border-[#1472FF] text-slate-700 hover:text-[#1472FF] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
          >
            <i class="fa-solid fa-up-right-from-square text-[10px]"></i>
            <span>Lihat Web</span>
          </NuxtLink>
          <button
            type="button"
            class="px-3 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            @click="handleLogout"
          >
            <i class="fa-solid fa-right-from-bracket text-[10px]"></i>
            <span>Keluar</span>
          </button>
        </div>
      </div>
    </aside>

    <!-- ═══════════════════════════════════════════════════════════════════
         MAIN CONTENT AREA
         ═══════════════════════════════════════════════════════════════════ -->
    <main class="flex-1 min-w-0 p-5 sm:p-8 lg:p-10 max-w-[1440px]">
      <!-- Top Action Bar -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-200/80">
        <div>
          <div class="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1472FF]">
            <span>CMS Control Center</span>
            <span>•</span>
            <span>{{ currentTabMeta?.label }}</span>
          </div>
          <h1 class="text-2xl sm:text-3xl font-bold text-slate-900 mt-1 font-['Fredoka',sans-serif]">
            {{ currentTabMeta?.title }}
          </h1>
          <p class="text-xs sm:text-sm text-slate-500 mt-0.5">
            {{ currentTabMeta?.subtitle }}
          </p>
        </div>

        <div class="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            class="px-4 py-2.5 rounded-xl bg-white border border-slate-200/90 hover:border-slate-300 text-slate-700 text-xs font-semibold inline-flex items-center gap-2 shadow-2xs cursor-pointer"
            @click="loadAllCmsData"
          >
            <i class="fa-solid fa-rotate text-xs" :class="{ 'fa-spin': loadingData }"></i>
            <span>Muat Ulang Data</span>
          </button>
        </div>
      </div>

      <!-- ─────────────────────────────────────────────────────────────────
           TAB 1: OVERVIEW DASHBOARD
           ───────────────────────────────────────────────────────────────── -->
      <div v-if="activeTab === 'overview'" class="space-y-8">
        <!-- Stats Cards Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div
            v-for="stat in overviewCards"
            :key="stat.label"
            class="admin-card p-5 cursor-pointer hover:border-[#1472FF]/50 transition-all"
            @click="selectTab(stat.tab)"
          >
            <div class="flex items-center justify-between mb-3">
              <div class="w-10 h-10 rounded-xl bg-[#1472FF]/10 text-[#1472FF] flex items-center justify-center text-base">
                <i :class="stat.icon"></i>
              </div>
              <span class="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Kelola →</span>
            </div>
            <div class="text-3xl font-bold text-slate-900 font-['Fredoka',sans-serif]">{{ stat.count }}</div>
            <div class="text-xs font-semibold text-slate-600 mt-0.5">{{ stat.label }}</div>
            <div class="text-[11px] text-slate-400 mt-1">{{ stat.sub }}</div>
          </div>
        </div>

        <!-- Quick Analytics Overview Banner -->
        <div class="admin-card p-6 bg-gradient-to-br from-white via-white to-blue-50/50 border-[#1472FF]/25">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
            <div>
              <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#1472FF]/10 text-[#1472FF] text-[10px] font-bold uppercase tracking-wider mb-1">
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>Realtime User Click &amp; Visit Tracker</span>
              </div>
              <h2 class="text-base sm:text-lg font-bold text-slate-900">Ringkasan Analitik Klik &amp; Kunjungan User</h2>
              <p class="text-xs text-slate-500">Rekap otomatis setiap tap tombol di <code>/portal</code> maupun seluruh halaman website</p>
            </div>
            <button
              type="button"
              class="px-4 py-2 rounded-xl bg-[#1472FF] hover:bg-[#0f5ed6] text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer shrink-0 shadow-sm shadow-[#1472FF]/20"
              @click="selectTab('analytics')"
            >
              <i class="fa-solid fa-chart-line"></i>
              <span>Buka Analytical View Lengkap</span>
            </button>
          </div>

          <div class="grid grid-cols-2 md:grid-cols-4 gap-3.5 mb-5">
            <div class="p-3.5 rounded-2xl bg-white border border-slate-200/80">
              <div class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Total Klik Link</div>
              <div class="text-2xl font-bold text-slate-900 mt-1 font-['Fredoka',sans-serif]">
                {{ analyticsData.summary?.totalClicks || 0 }}
              </div>
              <div class="text-[11px] text-emerald-600 font-semibold mt-0.5">
                +{{ analyticsData.summary?.todayClicks || 0 }} klik hari ini
              </div>
            </div>
            <div class="p-3.5 rounded-2xl bg-white border border-slate-200/80">
              <div class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Klik dari /portal</div>
              <div class="text-2xl font-bold text-[#1472FF] mt-1 font-['Fredoka',sans-serif]">
                {{ analyticsData.summary?.portalClicks || 0 }}
              </div>
              <div class="text-[11px] text-slate-500 mt-0.5">
                {{ analyticsData.summary?.portalPageViews || 0 }} kunjungan halaman /portal
              </div>
            </div>
            <div class="p-3.5 rounded-2xl bg-white border border-slate-200/80">
              <div class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Total Pageviews</div>
              <div class="text-2xl font-bold text-slate-900 mt-1 font-['Fredoka',sans-serif]">
                {{ analyticsData.summary?.totalPageViews || 0 }}
              </div>
              <div class="text-[11px] text-sky-600 font-semibold mt-0.5">
                +{{ analyticsData.summary?.todayPageViews || 0 }} kunjungan hari ini
              </div>
            </div>
            <div class="p-3.5 rounded-2xl bg-white border border-slate-200/80">
              <div class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Klik Mobile vs Desktop</div>
              <div class="text-2xl font-bold text-slate-900 mt-1 font-['Fredoka',sans-serif]">
                {{ analyticsData.summary?.mobileClicks || 0 }} <span class="text-xs font-normal text-slate-400">/</span> {{ analyticsData.summary?.desktopClicks || 0 }}
              </div>
              <div class="text-[11px] text-slate-500 mt-0.5">Mobile / Desktop taps</div>
            </div>
          </div>

          <!-- Top 4 Clicked Links Preview -->
          <div v-if="analyticsData.linkStats?.length" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div
              v-for="lnk in analyticsData.linkStats.slice(0, 4)"
              :key="lnk.key"
              class="p-3 rounded-xl bg-slate-50/90 border border-slate-200/70 flex items-center justify-between gap-2"
            >
              <div class="min-w-0">
                <div class="text-xs font-bold text-slate-800 truncate">{{ lnk.label }}</div>
                <div class="text-[10px] text-slate-400 truncate">Sumber: {{ lnk.sourcePath }}</div>
              </div>
              <div class="px-2.5 py-1 rounded-lg bg-[#1472FF]/10 text-[#1472FF] font-bold text-xs shrink-0">
                {{ lnk.clicks }} klik
              </div>
            </div>
          </div>
        </div>

        <!-- Quick Company Identity Summary & Recent Messages -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div class="lg:col-span-7 admin-card p-6">
            <div class="flex items-center justify-between mb-5">
              <div>
                <h2 class="text-base font-bold text-slate-900">Identitas Utama Perusahaan</h2>
                <p class="text-xs text-slate-500">Data aktif yang tampil pada Hero, HUD, dan Footer website</p>
              </div>
              <button
                type="button"
                class="px-3.5 py-1.5 rounded-xl bg-[#1472FF]/10 text-[#1472FF] text-xs font-bold cursor-pointer hover:bg-[#1472FF] hover:text-white transition-colors"
                @click="selectTab('settings')"
              >
                Edit Identitas
              </button>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200/60">
                <span class="text-slate-400 font-semibold block mb-1">NAMA BRAND &amp; BADAN HUKUM</span>
                <div class="font-bold text-slate-900 text-sm">{{ settingsForm.brandShort }} — {{ settingsForm.companyName }}</div>
                <div class="text-[#1472FF] font-semibold mt-0.5">{{ settingsForm.legalName }}</div>
              </div>
              <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200/60">
                <span class="text-slate-400 font-semibold block mb-1">KONTAK RESMI</span>
                <div class="font-bold text-slate-900">{{ settingsForm.email }}</div>
                <div class="text-slate-600 mt-0.5">{{ settingsForm.phoneDisplay }}</div>
              </div>
              <div class="sm:col-span-2 p-3.5 rounded-xl bg-slate-50 border border-slate-200/60">
                <span class="text-slate-400 font-semibold block mb-1">ALAMAT KANTOR</span>
                <div class="font-medium text-slate-700 leading-relaxed">{{ settingsForm.address }}</div>
              </div>
            </div>
          </div>

          <!-- Recent Inbox Messages -->
          <div class="lg:col-span-5 admin-card p-6 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between mb-4">
                <div>
                  <h2 class="text-base font-bold text-slate-900">Pesan Masuk Terbaru</h2>
                  <p class="text-xs text-slate-500">Dari formulir Hubungi Kami</p>
                </div>
                <button
                  type="button"
                  class="text-xs font-bold text-[#1472FF] hover:underline cursor-pointer"
                  @click="selectTab('messages')"
                >
                  Lihat Semua ({{ messagesList.length }})
                </button>
              </div>

              <div v-if="messagesList.length === 0" class="py-10 text-center text-xs text-slate-400">
                Belum ada pesan masuk.
              </div>
              <div v-else class="space-y-3">
                <div
                  v-for="msg in messagesList.slice(0, 3)"
                  :key="msg.id"
                  class="p-3.5 rounded-xl border transition-colors cursor-pointer"
                  :class="
                    msg.status === 'unread'
                      ? 'bg-blue-50/60 border-[#1472FF]/30'
                      : 'bg-slate-50 border-slate-200/70'
                  "
                  @click="selectTab('messages')"
                >
                  <div class="flex items-center justify-between gap-2 mb-1">
                    <span class="font-bold text-xs text-slate-900">{{ msg.name }}</span>
                    <span
                      class="px-2 py-0.5 rounded-full text-[10px] font-bold"
                      :class="
                        msg.status === 'unread'
                          ? 'bg-[#1472FF] text-white'
                          : 'bg-slate-200 text-slate-600'
                      "
                    >
                      {{ msg.status === 'unread' ? 'Baru' : msg.status }}
                    </span>
                  </div>
                  <p class="text-xs text-slate-600 line-clamp-2">{{ msg.message }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ─────────────────────────────────────────────────────────────────
           TAB 1B: ANALYTICAL VIEW PER KLIK USER & TRAFFIC
           ───────────────────────────────────────────────────────────────── -->
      <div v-else-if="activeTab === 'analytics'" class="space-y-6">
        <!-- Top KPI Summary Cards -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div class="admin-card p-5 border-l-4 border-l-[#1472FF]">
            <div class="flex items-center justify-between mb-2">
              <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Total Klik Link (All-Time)</span>
              <div class="w-9 h-9 rounded-xl bg-[#1472FF]/10 text-[#1472FF] flex items-center justify-center">
                <i class="fa-solid fa-hand-pointer"></i>
              </div>
            </div>
            <div class="text-3xl font-bold text-slate-900 font-['Fredoka',sans-serif]">
              {{ analyticsData.summary?.totalClicks || 0 }}
            </div>
            <div class="text-xs text-emerald-600 font-semibold mt-1">
              <i class="fa-solid fa-bolt mr-1"></i>+{{ analyticsData.summary?.todayClicks || 0 }} klik tercatat hari ini
            </div>
          </div>

          <div class="admin-card p-5 border-l-4 border-l-cyan-500">
            <div class="flex items-center justify-between mb-2">
              <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Klik dari Halaman /portal</span>
              <div class="w-9 h-9 rounded-xl bg-cyan-500/10 text-cyan-600 flex items-center justify-center">
                <i class="fa-solid fa-compass"></i>
              </div>
            </div>
            <div class="text-3xl font-bold text-[#1472FF] font-['Fredoka',sans-serif]">
              {{ analyticsData.summary?.portalClicks || 0 }}
            </div>
            <div class="text-xs text-slate-500 mt-1">
              Dari {{ analyticsData.summary?.portalPageViews || 0 }} total kunjungan ke <code>/portal</code>
            </div>
          </div>

          <div class="admin-card p-5 border-l-4 border-l-indigo-500">
            <div class="flex items-center justify-between mb-2">
              <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Total Kunjungan Halaman</span>
              <div class="w-9 h-9 rounded-xl bg-indigo-500/10 text-indigo-600 flex items-center justify-center">
                <i class="fa-solid fa-eye"></i>
              </div>
            </div>
            <div class="text-3xl font-bold text-slate-900 font-['Fredoka',sans-serif]">
              {{ analyticsData.summary?.totalPageViews || 0 }}
            </div>
            <div class="text-xs text-indigo-600 font-semibold mt-1">
              +{{ analyticsData.summary?.todayPageViews || 0 }} pageviews hari ini
            </div>
          </div>

          <div class="admin-card p-5 border-l-4 border-l-emerald-500">
            <div class="flex items-center justify-between mb-2">
              <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Perangkat Pengunjung</span>
              <div class="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
                <i class="fa-solid fa-mobile-screen-button"></i>
              </div>
            </div>
            <div class="flex items-baseline gap-2">
              <span class="text-2xl font-bold text-slate-900 font-['Fredoka',sans-serif]">
                {{ analyticsData.summary?.mobileClicks || 0 }} Mobile
              </span>
              <span class="text-xs text-slate-400">•</span>
              <span class="text-sm font-bold text-slate-600">
                {{ analyticsData.summary?.desktopClicks || 0 }} Desktop
              </span>
            </div>
            <div class="text-xs text-slate-500 mt-1">
              Tablet: {{ analyticsData.summary?.tabletClicks || 0 }} klik
            </div>
          </div>
        </div>

        <!-- 7-Day Traffic Trend & Page Visit Breakdown -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <!-- 7-Day Trend Bar Chart -->
          <div class="lg:col-span-7 admin-card p-6 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between mb-4">
                <div>
                  <h2 class="text-base font-bold text-slate-900">Tren Aktivitas 7 Hari Terakhir (WIB)</h2>
                  <p class="text-xs text-slate-500">Perbandingan jumlah klik tombol/link vs kunjungan halaman per hari</p>
                </div>
                <div class="flex items-center gap-3 text-[11px] font-bold">
                  <span class="inline-flex items-center gap-1.5 text-[#1472FF]">
                    <span class="w-2.5 h-2.5 rounded-xs bg-[#1472FF]"></span> Klik Link
                  </span>
                  <span class="inline-flex items-center gap-1.5 text-sky-400">
                    <span class="w-2.5 h-2.5 rounded-xs bg-sky-300"></span> Kunjungan
                  </span>
                </div>
              </div>

              <div class="grid grid-cols-7 gap-2.5 pt-4 pb-2 items-end h-44 border-b border-slate-200/80">
                <div
                  v-for="day in analyticsData.dailyTrend"
                  :key="day.date"
                  class="flex flex-col items-center justify-end h-full gap-1.5"
                >
                  <div class="text-[10px] font-bold text-slate-600">
                    {{ day.clicks + day.views }}
                  </div>
                  <div class="w-full max-w-[42px] flex items-end justify-center gap-1 h-28">
                    <div
                      class="w-1/2 bg-[#1472FF] rounded-t-md transition-all"
                      :style="{ height: `${getTrendBarHeight(day.clicks)}%` }"
                      :title="`${day.clicks} Klik Link`"
                    ></div>
                    <div
                      class="w-1/2 bg-sky-300 rounded-t-md transition-all"
                      :style="{ height: `${getTrendBarHeight(day.views)}%` }"
                      :title="`${day.views} Kunjungan`"
                    ></div>
                  </div>
                  <div class="text-[10px] font-semibold text-slate-500 text-center leading-tight">
                    {{ day.label }}
                  </div>
                </div>
              </div>
            </div>

            <div class="pt-3 flex items-center justify-between text-xs text-slate-500">
              <span>Data direkam otomatis via Beacon API tanpa memperlambat halaman</span>
              <button
                type="button"
                class="text-[#1472FF] font-bold hover:underline cursor-pointer"
                @click="loadAnalyticsData"
              >
                <i class="fa-solid fa-rotate mr-1"></i>Refresh Grafik
              </button>
            </div>
          </div>

          <!-- Per-Page Visits Table -->
          <div class="lg:col-span-5 admin-card p-6 flex flex-col justify-between">
            <div>
              <h2 class="text-base font-bold text-slate-900 mb-1">Kunjungan per Halaman (Pageviews)</h2>
              <p class="text-xs text-slate-500 mb-4">Halaman mana yang paling sering dibuka oleh pengunjung</p>

              <div class="space-y-2.5">
                <div
                  v-for="pg in analyticsData.pageStats"
                  :key="pg.path"
                  class="p-3 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center justify-between gap-3"
                >
                  <div class="min-w-0">
                    <div class="flex items-center gap-2">
                      <span class="font-bold text-xs text-slate-900 truncate">{{ pg.title }}</span>
                      <code class="px-1.5 py-0.5 rounded bg-blue-50 text-[#1472FF] text-[10px] font-bold">{{ pg.path }}</code>
                    </div>
                    <div class="text-[10px] text-slate-400 mt-0.5">
                      Mobile: {{ pg.mobileViews }} • Desktop: {{ pg.desktopViews }} • Tablet: {{ pg.tabletViews }}
                    </div>
                  </div>
                  <div class="text-right shrink-0">
                    <div class="text-sm font-bold text-slate-900">{{ pg.views }}x</div>
                    <div class="text-[10px] text-slate-400">dilihat</div>
                  </div>
                </div>
              </div>
            </div>

            <div class="pt-4 mt-4 border-t border-slate-200/70 flex items-center justify-between">
              <span class="text-[11px] text-slate-400">Ingin mereset counter dari 0?</span>
              <button
                type="button"
                class="px-3 py-1.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold cursor-pointer"
                @click="resetAnalytics"
              >
                <i class="fa-regular fa-trash-can mr-1"></i>Reset Analitik
              </button>
            </div>
          </div>
        </div>

        <!-- Per-Link Click Leaderboard Table -->
        <div class="admin-card p-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
            <div>
              <h2 class="text-lg font-bold text-slate-900">Peringkat Klik per Tautan / Tombol (Per-Tap Analytics)</h2>
              <p class="text-xs text-slate-500">
                Melacak setiap klik user pada tombol ekosistem <code>/portal</code> (Web iCraft, iC-Game Z, iC-Market, iC-Internship, WA, Sosmed) maupun halaman utama.
              </p>
            </div>

            <div class="flex flex-wrap items-center gap-2">
              <button
                v-for="src in [
                  { id: 'all', label: 'Semua Sumber' },
                  { id: '/portal', label: 'Khusus /portal' },
                  { id: '/', label: 'Halaman Utama (/)' },
                  { id: 'other', label: 'Sub-Halaman Lain' }
                ]"
                :key="src.id"
                type="button"
                class="px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-colors"
                :class="
                  analyticsSourceFilter === src.id
                    ? 'bg-[#1472FF] text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                "
                @click="analyticsSourceFilter = src.id"
              >
                {{ src.label }}
              </button>
            </div>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  <th class="py-3 px-3">Tombol / Link yang Diklik</th>
                  <th class="py-3 px-3">Kategori</th>
                  <th class="py-3 px-3">Halaman Sumber</th>
                  <th class="py-3 px-3 text-center">Total Klik</th>
                  <th class="py-3 px-3 text-center">Mobile / Desktop</th>
                  <th class="py-3 px-3 w-44">Porsi Klik (%)</th>
                  <th class="py-3 px-3">Klik Terakhir</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-200/60 text-xs">
                <tr
                  v-for="item in filteredLinkStats"
                  :key="item.key"
                  class="hover:bg-slate-50/90 transition-colors"
                >
                  <td class="py-3.5 px-3">
                    <div class="font-bold text-slate-900">{{ item.label }}</div>
                    <div class="text-[11px] text-slate-400 truncate max-w-[260px]">{{ item.targetUrl }}</div>
                  </td>
                  <td class="py-3.5 px-3">
                    <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-[#1472FF]">
                      {{ item.category }}
                    </span>
                  </td>
                  <td class="py-3.5 px-3">
                    <code class="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-bold text-[11px]">
                      {{ item.sourcePath }}
                    </code>
                  </td>
                  <td class="py-3.5 px-3 text-center">
                    <span class="px-3 py-1 rounded-xl bg-[#1472FF]/10 text-[#1472FF] font-bold text-sm">
                      {{ item.clicks }}
                    </span>
                  </td>
                  <td class="py-3.5 px-3 text-center text-slate-600 font-medium">
                    <span title="Mobile"><i class="fa-solid fa-mobile-screen text-slate-400 mr-1"></i>{{ item.mobileClicks }}</span>
                    <span class="mx-1.5 text-slate-300">|</span>
                    <span title="Desktop"><i class="fa-solid fa-desktop text-slate-400 mr-1"></i>{{ item.desktopClicks }}</span>
                  </td>
                  <td class="py-3.5 px-3">
                    <div class="flex items-center gap-2">
                      <div class="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden">
                        <div
                          class="h-full bg-gradient-to-r from-[#1472FF] to-[#00d2ff] rounded-full"
                          :style="{ width: `${Math.max(item.sharePercent || 0, item.clicks > 0 ? 6 : 0)}%` }"
                        ></div>
                      </div>
                      <span class="text-[11px] font-bold text-slate-600 w-9 text-right">{{ item.sharePercent || 0 }}%</span>
                    </div>
                  </td>
                  <td class="py-3.5 px-3 text-[11px] text-slate-400 font-mono">
                    {{ item.lastClickedAt ? formatDate(item.lastClickedAt) : 'Belum ada klik' }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Realtime Event Stream Log -->
        <div class="admin-card p-6">
          <div class="flex items-center justify-between mb-4">
            <div>
              <h2 class="text-base font-bold text-slate-900">Log Aktivitas Pengunjung Real-Time (150 Event Terakhir)</h2>
              <p class="text-xs text-slate-500">Daftar kronologis setiap tap link dan kunjungan halaman dari pengunjung</p>
            </div>
            <span class="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
              {{ analyticsData.recentEvents?.length || 0 }} Log Tersimpan
            </span>
          </div>

          <div v-if="!analyticsData.recentEvents?.length" class="py-10 text-center text-xs text-slate-400">
            Belum ada riwayat klik atau kunjungan yang tercatat.
          </div>

          <div v-else class="max-h-96 overflow-y-auto divide-y divide-slate-100 text-xs">
            <div
              v-for="ev in analyticsData.recentEvents"
              :key="ev.id"
              class="py-2.5 px-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-slate-50 rounded-xl"
            >
              <div class="flex items-center gap-2.5 min-w-0">
                <span
                  class="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase shrink-0"
                  :class="
                    ev.type === 'click'
                      ? 'bg-[#1472FF] text-white'
                      : 'bg-slate-200 text-slate-700'
                  "
                >
                  {{ ev.type === 'click' ? 'KLIK' : 'VIEW' }}
                </span>
                <span class="font-bold text-slate-900 truncate">{{ ev.label }}</span>
                <span class="text-slate-400 text-[11px] truncate hidden md:inline">({{ ev.targetUrl }})</span>
              </div>

              <div class="flex items-center gap-3 text-[11px] text-slate-500 shrink-0">
                <code class="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700">{{ ev.sourcePath }}</code>
                <span class="capitalize">
                  <i :class="ev.device === 'mobile' ? 'fa-solid fa-mobile-screen' : 'fa-solid fa-desktop'" class="mr-1 text-slate-400"></i>
                  {{ ev.device }} • {{ ev.browser }}
                </span>
                <span class="text-slate-400 font-mono">{{ formatDate(ev.createdAt) }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ─────────────────────────────────────────────────────────────────
           TAB 2: GLOBAL SETTINGS, HERO, VISI & FOOTER
           ───────────────────────────────────────────────────────────────── -->
      <form v-else-if="activeTab === 'settings'" class="space-y-6" @submit.prevent="saveSettings">
        <!-- Section A: Identitas Brand & Legal -->
        <div class="admin-card p-6">
          <h2 class="text-base font-bold text-slate-900 mb-1 flex items-center gap-2">
            <i class="fa-solid fa-building text-[#1472FF]"></i>
            <span>1. Identitas Brand &amp; Badan Hukum</span>
          </h2>
          <p class="text-xs text-slate-500 mb-5">
            Digunakan pada HUD sudut layar, Footer, serta metadata perusahaan.
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label class="admin-label">Nama Singkat Brand (Footer/HUD)</label>
              <input v-model="settingsForm.brandShort" type="text" class="admin-field" placeholder="iCraft.DS" />
            </div>
            <div>
              <label class="admin-label">Nama Lengkap Unit</label>
              <input v-model="settingsForm.companyName" type="text" class="admin-field" placeholder="iCraft Digital Service" />
            </div>
            <div>
              <label class="admin-label">Nama Resmi PT (Badan Hukum)</label>
              <input v-model="settingsForm.legalName" type="text" class="admin-field" placeholder="PT. NIRMALA KREASI BERSAMA" />
            </div>
            <div>
              <label class="admin-label">Tagline Utama</label>
              <input v-model="settingsForm.tagline" type="text" class="admin-field" placeholder="CRAFTING THE UNSEEN" />
            </div>
          </div>
        </div>

        <!-- Section B: Narasi Utama & Statistik -->
        <div class="admin-card p-6">
          <h2 class="text-base font-bold text-slate-900 mb-1 flex items-center gap-2">
            <i class="fa-solid fa-wand-magic-sparkles text-[#1472FF]"></i>
            <span>2. Deskripsi Perusahaan, Statistik &amp; Visi</span>
          </h2>
          <p class="text-xs text-slate-500 mb-5">
            Mengatur deskripsi utama perusahaan di About &amp; Footer serta angka pencapaian.
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div class="md:col-span-2">
              <label class="admin-label">Deskripsi Utama Perusahaan (Footer &amp; Profil Singkat)</label>
              <textarea v-model="settingsForm.heroLead" rows="3" class="admin-field"></textarea>
            </div>

            <div>
              <label class="admin-label">Judul Visi Perusahaan</label>
              <input v-model="settingsForm.visionTitle" type="text" class="admin-field" />
            </div>
            <div>
              <label class="admin-label">Lokasi Singkat (HUD &amp; Footer)</label>
              <input v-model="settingsForm.locationShort" type="text" class="admin-field" placeholder="Bandung, Indonesia" />
            </div>

            <div>
              <label class="admin-label">Paragraf Visi 1</label>
              <textarea v-model="settingsForm.visionP1" rows="3" class="admin-field"></textarea>
            </div>
            <div>
              <label class="admin-label">Paragraf Visi 2</label>
              <textarea v-model="settingsForm.visionP2" rows="3" class="admin-field"></textarea>
            </div>
          </div>

          <div class="grid grid-cols-2 md:grid-cols-6 gap-3 pt-3 border-t border-slate-200/70">
            <div>
              <label class="admin-label">Stat 1 (Angka)</label>
              <input v-model="settingsForm.stat1Value" type="text" class="admin-field" />
            </div>
            <div>
              <label class="admin-label">Stat 1 (Label)</label>
              <input v-model="settingsForm.stat1Label" type="text" class="admin-field" />
            </div>
            <div>
              <label class="admin-label">Stat 2 (Angka)</label>
              <input v-model="settingsForm.stat2Value" type="text" class="admin-field" />
            </div>
            <div>
              <label class="admin-label">Stat 2 (Label)</label>
              <input v-model="settingsForm.stat2Label" type="text" class="admin-field" />
            </div>
            <div>
              <label class="admin-label">Stat 3 (Angka)</label>
              <input v-model="settingsForm.stat3Value" type="text" class="admin-field" />
            </div>
            <div>
              <label class="admin-label">Stat 3 (Label)</label>
              <input v-model="settingsForm.stat3Label" type="text" class="admin-field" />
            </div>
          </div>
        </div>

        <!-- Section C: Kontak Resmi, Alamat & Sosial Media -->
        <div class="admin-card p-6">
          <h2 class="text-base font-bold text-slate-900 mb-1 flex items-center gap-2">
            <i class="fa-solid fa-address-book text-[#1472FF]"></i>
            <span>3. Kontak Resmi, Alamat Kantor &amp; Tautan Sosial Media</span>
          </h2>
          <p class="text-xs text-slate-500 mb-5">
            Otomatis memperbarui bagian Footer dan sheet Hubungi Kami.
          </p>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <label class="admin-label">Email Resmi</label>
              <input v-model="settingsForm.email" type="email" class="admin-field" />
            </div>
            <div>
              <label class="admin-label">Nomor Telepon / WA (Tampilan)</label>
              <input v-model="settingsForm.phoneDisplay" type="text" class="admin-field" placeholder="+62 851-7426-4123" />
            </div>
            <div>
              <label class="admin-label">Nomor WhatsApp (Format 628... untuk Link API)</label>
              <input v-model="settingsForm.whatsappNumber" type="text" class="admin-field" placeholder="6285174264123" />
            </div>
          </div>

          <div class="mb-4">
            <label class="admin-label">Alamat Lengkap Kantor</label>
            <textarea v-model="settingsForm.address" rows="2" class="admin-field"></textarea>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <div>
              <label class="admin-label">URL Instagram</label>
              <input v-model="settingsForm.instagramUrl" type="text" class="admin-field" />
            </div>
            <div>
              <label class="admin-label">URL TikTok</label>
              <input v-model="settingsForm.tiktokUrl" type="text" class="admin-field" placeholder="https://www.tiktok.com/@icraft.digital" />
            </div>
            <div>
              <label class="admin-label">URL LinkedIn</label>
              <input v-model="settingsForm.linkedinUrl" type="text" class="admin-field" />
            </div>
            <div>
              <label class="admin-label">URL GitHub</label>
              <input v-model="settingsForm.githubUrl" type="text" class="admin-field" />
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <label class="admin-label">URL iC-Game Z (Portal Ekosistem)</label>
              <input v-model="settingsForm.gamezUrl" type="text" class="admin-field" placeholder="https://gamez.icraftds.id" />
            </div>
            <div>
              <label class="admin-label">URL iC-Market (Portal Ekosistem)</label>
              <input v-model="settingsForm.marketUrl" type="text" class="admin-field" placeholder="https://market.icraftds.id" />
            </div>
            <div>
              <label class="admin-label">URL iC-Internship (Portal Ekosistem)</label>
              <input v-model="settingsForm.internshipUrl" type="text" class="admin-field" placeholder="https://internship.icraftds.id" />
            </div>
          </div>

          <div>
            <label class="admin-label">Teks Hak Cipta (Copyright Footer)</label>
            <input v-model="settingsForm.copyrightText" type="text" class="admin-field" />
          </div>
        </div>

        <!-- Section D: Teks Hero Bento, HUD 3D, dan Header Tiap Halaman -->
        <div class="admin-card p-6">
          <h2 class="text-base font-bold text-slate-900 mb-1 flex items-center gap-2">
            <i class="fa-solid fa-desktop text-[#1472FF]"></i>
            <span>4. Kustomisasi Detail Hero Bento, HUD 3D &amp; Judul Halaman</span>
          </h2>
          <p class="text-xs text-slate-500 mb-5">
            Sinkronisasi penuh untuk seluruh teks kartu Hero, statistik HUD sudut kanan bawah, hingga header halaman Portofolio &amp; Pricing.
          </p>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <label class="admin-label">Badge Hero About</label>
              <input v-model="settingsForm.heroBadge" type="text" class="admin-field" placeholder="Crafting the Unseen" />
            </div>
            <div>
              <label class="admin-label">Judul Hero Baris 1</label>
              <input v-model="settingsForm.heroTitleLine1" type="text" class="admin-field" placeholder="Arsitektur Perangkat Lunak" />
            </div>
            <div>
              <label class="admin-label">Judul Hero Baris 2 (Italic)</label>
              <input v-model="settingsForm.heroTitleLine2" type="text" class="admin-field" placeholder="Ekosistem Digital" />
            </div>
            <div class="md:col-span-2">
              <label class="admin-label">Deskripsi Hero Stage</label>
              <textarea v-model="settingsForm.heroDescription" rows="2" class="admin-field"></textarea>
            </div>
            <div>
              <label class="admin-label">Angka Mitra Aktif (Bento Pill)</label>
              <input v-model="settingsForm.activePartnersStat" type="text" class="admin-field" placeholder="12+ Instansi" />
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-slate-200/70 mb-4">
            <div>
              <label class="admin-label">Kartu Bento 1 (Judul)</label>
              <input v-model="settingsForm.card1Title" type="text" class="admin-field" />
              <label class="admin-label mt-2">Kartu Bento 1 (Deskripsi)</label>
              <textarea v-model="settingsForm.card1Desc" rows="2" class="admin-field"></textarea>
            </div>
            <div>
              <label class="admin-label">Kartu Bento 2 (Judul)</label>
              <input v-model="settingsForm.card2Title" type="text" class="admin-field" />
              <label class="admin-label mt-2">Kartu Bento 2 (Deskripsi)</label>
              <textarea v-model="settingsForm.card2Desc" rows="2" class="admin-field"></textarea>
            </div>
            <div>
              <label class="admin-label">Kartu Bento 3 (Angka Uptime)</label>
              <input v-model="settingsForm.uptimeStat" type="text" class="admin-field" placeholder="99.9%" />
              <label class="admin-label mt-2">Subjudul HUD 3D Kanan Bawah</label>
              <input v-model="settingsForm.hudSubtitle" type="text" class="admin-field" />
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-4 gap-4 pt-4 border-t border-slate-200/70">
            <div>
              <label class="admin-label">HUD Stat Proyek</label>
              <input v-model="settingsForm.projectsStat" type="text" class="admin-field" placeholder="40+" />
            </div>
            <div>
              <label class="admin-label">HUD Stat Klien</label>
              <input v-model="settingsForm.clientsStat" type="text" class="admin-field" placeholder="10+" />
            </div>
            <div>
              <label class="admin-label">Judul Halaman Portofolio</label>
              <input v-model="settingsForm.portfolioTitleLine1" type="text" class="admin-field" placeholder="Portofolio" />
            </div>
            <div>
              <label class="admin-label">Judul Halaman Pricing</label>
              <input v-model="settingsForm.pricingTitleLine1" type="text" class="admin-field" placeholder="Hosting Web" />
            </div>
          </div>
        </div>

        <div class="flex justify-end">
          <button
            type="submit"
            :disabled="savingSettings"
            class="px-6 py-3 rounded-2xl bg-[#1472FF] hover:bg-[#0f5ed6] text-white font-bold text-xs sm:text-sm shadow-lg shadow-[#1472FF]/25 inline-flex items-center gap-2 cursor-pointer"
          >
            <i v-if="savingSettings" class="fa-solid fa-circle-notch fa-spin"></i>
            <i v-else class="fa-solid fa-floppy-disk"></i>
            <span>{{ savingSettings ? 'Menyimpan Perubahan...' : 'Simpan Pengaturan Global' }}</span>
          </button>
        </div>
      </form>

      <!-- ─────────────────────────────────────────────────────────────────
           TAB 3: ENAM PILAR ICRAFT & CORE STRENGTHS
           ───────────────────────────────────────────────────────────────── -->
      <div v-else-if="activeTab === 'pillars'" class="space-y-8">
        <!-- Sub-section 1: Enam Pilar iCraft (I-C-R-A-F-T) -->
        <div class="admin-card p-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <h2 class="text-lg font-bold text-slate-900">Pilar Komitmen iCraft (I-C-R-A-F-T)</h2>
              <p class="text-xs text-slate-500">Daftar pilar nilai utama perusahaan yang tampil di halaman Tentang Kami.</p>
            </div>
            <button
              type="button"
              class="px-4 py-2.5 rounded-xl bg-[#1472FF] hover:bg-[#0f5ed6] text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer shrink-0"
              @click="openPillarModal()"
            >
              <i class="fa-solid fa-plus"></i>
              <span>Tambah Pilar Baru</span>
            </button>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div
              v-for="(item, idx) in pillarsList"
              :key="item.id"
              class="p-4 rounded-2xl border transition-all flex flex-col justify-between"
              :class="item.isActive ? 'bg-white border-slate-200/90' : 'bg-slate-100/70 border-slate-200/50 opacity-60'"
            >
              <div>
                <div class="flex items-center justify-between gap-2 mb-2.5">
                  <div class="flex items-center gap-2.5">
                    <span class="w-8 h-8 rounded-xl bg-[#1472FF]/12 text-[#1472FF] font-black text-sm flex items-center justify-center font-mono">
                      {{ item.letter }}
                    </span>
                    <div>
                      <h3 class="font-bold text-slate-900 text-sm">{{ item.title }}</h3>
                      <span class="text-[10px] text-slate-400 font-mono">Urutan #{{ idx + 1 }}</span>
                    </div>
                  </div>
                  <div class="flex items-center gap-1">
                    <button
                      type="button"
                      class="icon-action-btn"
                      :disabled="idx === 0"
                      title="Geser Naik"
                      @click="moveItem('pillars', idx, -1)"
                    >
                      <i class="fa-solid fa-chevron-up text-[10px]"></i>
                    </button>
                    <button
                      type="button"
                      class="icon-action-btn"
                      :disabled="idx === pillarsList.length - 1"
                      title="Geser Turun"
                      @click="moveItem('pillars', idx, 1)"
                    >
                      <i class="fa-solid fa-chevron-down text-[10px]"></i>
                    </button>
                  </div>
                </div>
                <p class="text-xs text-slate-600 leading-relaxed mb-4">{{ item.desc }}</p>
              </div>

              <div class="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <button
                  type="button"
                  class="font-semibold cursor-pointer"
                  :class="item.isActive ? 'text-emerald-600' : 'text-slate-400'"
                  @click="toggleItemActive('pillars', item)"
                >
                  <i :class="item.isActive ? 'fa-solid fa-eye mr-1' : 'fa-solid fa-eye-slash mr-1'"></i>
                  {{ item.isActive ? 'Aktif' : 'Disembunyikan' }}
                </button>
                <div class="flex items-center gap-2">
                  <button
                    type="button"
                    class="text-[#1472FF] hover:underline font-semibold cursor-pointer"
                    @click="openPillarModal(item)"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    class="text-red-500 hover:underline font-semibold cursor-pointer"
                    @click="deleteCollectionItem('pillars', item.id, item.title)"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Sub-section 2: Core Strengths -->
        <div class="admin-card p-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <h2 class="text-lg font-bold text-slate-900">Keunggulan Teknis (Core Strengths)</h2>
              <p class="text-xs text-slate-500">Kartu kapsul kaca berisi keunggulan teknis dan layanan iCraft.</p>
            </div>
            <button
              type="button"
              class="px-4 py-2.5 rounded-xl bg-[#1472FF] hover:bg-[#0f5ed6] text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer shrink-0"
              @click="openStrengthModal()"
            >
              <i class="fa-solid fa-plus"></i>
              <span>Tambah Keunggulan</span>
            </button>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div
              v-for="(item, idx) in strengthsList"
              :key="item.id"
              class="p-4 rounded-2xl border transition-all flex flex-col justify-between"
              :class="item.isActive ? 'bg-white border-slate-200/90' : 'bg-slate-100/70 border-slate-200/50 opacity-60'"
            >
              <div>
                <div class="flex items-center justify-between mb-3">
                  <div class="w-9 h-9 rounded-xl bg-[#1472FF] text-white flex items-center justify-center text-sm">
                    <i :class="item.icon"></i>
                  </div>
                  <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-[#1472FF]">
                    {{ item.tag }}
                  </span>
                </div>
                <h3 class="font-bold text-slate-900 text-sm mb-1.5">{{ item.title }}</h3>
                <p class="text-xs text-slate-600 leading-relaxed mb-4">{{ item.desc }}</p>
              </div>

              <div class="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <button
                  type="button"
                  class="font-semibold cursor-pointer"
                  :class="item.isActive ? 'text-emerald-600' : 'text-slate-400'"
                  @click="toggleItemActive('strengths', item)"
                >
                  {{ item.isActive ? 'Aktif' : 'Nonaktif' }}
                </button>
                <div class="flex items-center gap-2">
                  <button
                    type="button"
                    class="text-[#1472FF] hover:underline font-semibold cursor-pointer"
                    @click="openStrengthModal(item)"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    class="text-red-500 hover:underline font-semibold cursor-pointer"
                    @click="deleteCollectionItem('strengths', item.id, item.title)"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ─────────────────────────────────────────────────────────────────
           TAB 4: TIM & KREATOR (3D ID CARD & FOTO)
           ───────────────────────────────────────────────────────────────── -->
      <div v-else-if="activeTab === 'team'" class="space-y-6">
        <div class="admin-card p-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 class="text-lg font-bold text-slate-900">Daftar Anggota Tim &amp; 3D ID Card</h2>
              <p class="text-xs text-slate-500">
                Kelola foto profil atau unggah ID Card 3D resmi (rasio 662×1024), jabatan, bio, dan keahlian tiap anggota tim.
              </p>
            </div>
            <button
              type="button"
              class="px-4 py-2.5 rounded-xl bg-[#1472FF] hover:bg-[#0f5ed6] text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer shrink-0"
              @click="openTeamModal()"
            >
              <i class="fa-solid fa-user-plus"></i>
              <span>Tambah Anggota Tim</span>
            </button>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
            <div
              v-for="(member, idx) in teamList"
              :key="member.id"
              class="rounded-2xl border overflow-hidden flex flex-col justify-between transition-all"
              :class="member.isActive ? 'bg-white border-slate-200/90 shadow-xs' : 'bg-slate-100/70 border-slate-200/50 opacity-60'"
            >
              <div>
                <!-- Preview Stage -->
                <div class="relative h-64 bg-gradient-to-b from-slate-100 to-slate-200 flex items-center justify-center overflow-hidden">
                  <img
                    v-if="member.photo"
                    :src="member.photo"
                    :alt="member.name"
                    class="w-full h-full"
                    :class="member.isIdCard ? 'object-contain p-2 bg-white' : 'object-cover'"
                  />
                  <div v-else class="flex flex-col items-center justify-center text-slate-400">
                    <div class="w-14 h-14 rounded-full bg-white shadow-xs flex items-center justify-center font-bold text-lg text-[#1472FF] mb-2">
                      {{ member.initial }}
                    </div>
                    <span class="text-[11px] font-semibold">Belum Ada Foto / ID Card</span>
                  </div>

                  <!-- Top Badges -->
                  <div class="absolute top-3 left-3 flex items-center gap-1.5">
                    <span class="px-2.5 py-1 rounded-lg bg-slate-900/80 text-white text-[10px] font-mono font-bold backdrop-blur-xs">
                      #{{ String(idx + 1).padStart(2, '0') }}
                    </span>
                    <span
                      class="px-2.5 py-1 rounded-lg text-[10px] font-bold backdrop-blur-xs"
                      :class="
                        member.isIdCard
                          ? 'bg-[#1472FF] text-white'
                          : 'bg-white/90 text-slate-700 border border-slate-200'
                      "
                    >
                      {{ member.isIdCard ? '3D ID Card' : 'Foto Standar' }}
                    </span>
                  </div>

                  <!-- Order Arrows -->
                  <div class="absolute top-3 right-3 flex items-center gap-1">
                    <button
                      type="button"
                      class="w-7 h-7 rounded-lg bg-white/90 hover:bg-white text-slate-700 flex items-center justify-center shadow-xs cursor-pointer disabled:opacity-40"
                      :disabled="idx === 0"
                      title="Geser Kiri/Naik"
                      @click="moveItem('team', idx, -1)"
                    >
                      <i class="fa-solid fa-chevron-left text-[10px]"></i>
                    </button>
                    <button
                      type="button"
                      class="w-7 h-7 rounded-lg bg-white/90 hover:bg-white text-slate-700 flex items-center justify-center shadow-xs cursor-pointer disabled:opacity-40"
                      :disabled="idx === teamList.length - 1"
                      title="Geser Kanan/Turun"
                      @click="moveItem('team', idx, 1)"
                    >
                      <i class="fa-solid fa-chevron-right text-[10px]"></i>
                    </button>
                  </div>
                </div>

                <!-- Member Details -->
                <div class="p-4">
                  <div class="text-[11px] font-bold text-[#1472FF] uppercase tracking-wider mb-0.5">
                    {{ member.role }} ({{ member.shortRole }})
                  </div>
                  <h3 class="font-bold text-slate-900 text-base leading-snug">{{ member.name }}</h3>
                  <p class="text-xs text-slate-500 mt-1.5 line-clamp-2 leading-relaxed">{{ member.bio }}</p>

                  <div class="flex flex-wrap gap-1.5 mt-3">
                    <span
                      v-for="skill in member.skills"
                      :key="skill"
                      class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-semibold"
                    >
                      {{ skill }}
                    </span>
                  </div>
                </div>
              </div>

              <div class="px-4 py-3 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between text-xs">
                <button
                  type="button"
                  class="font-semibold cursor-pointer"
                  :class="member.isActive ? 'text-emerald-600' : 'text-slate-400'"
                  @click="toggleItemActive('team', member)"
                >
                  <i :class="member.isActive ? 'fa-solid fa-eye mr-1' : 'fa-solid fa-eye-slash mr-1'"></i>
                  {{ member.isActive ? 'Tampil' : 'Sembunyi' }}
                </button>
                <div class="flex items-center gap-3">
                  <button
                    type="button"
                    class="text-[#1472FF] hover:underline font-bold cursor-pointer"
                    @click="openTeamModal(member)"
                  >
                    Edit Detail
                  </button>
                  <button
                    type="button"
                    class="text-red-500 hover:underline font-semibold cursor-pointer"
                    @click="deleteCollectionItem('team', member.id, member.name)"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ─────────────────────────────────────────────────────────────────
           TAB 5: KLIEN MARQUEE & TESTIMONI
           ───────────────────────────────────────────────────────────────── -->
      <div v-else-if="activeTab === 'clients'" class="space-y-8">
        <!-- Clients Marquee Section -->
        <div class="admin-card p-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 class="text-lg font-bold text-slate-900">Logo Klien &amp; Mitra (Marquee Berjalan)</h2>
              <p class="text-xs text-slate-500">
                Logo ditampilkan tanpa bingkai secara berjalan (marquee) dan memunculkan nama klien saat kursor diarahkan (hover).
              </p>
            </div>
            <button
              type="button"
              class="px-4 py-2.5 rounded-xl bg-[#1472FF] hover:bg-[#0f5ed6] text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer shrink-0"
              @click="openClientModal()"
            >
              <i class="fa-solid fa-plus"></i>
              <span>Tambah Klien Baru</span>
            </button>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div
              v-for="(client, idx) in clientsList"
              :key="client.id"
              class="p-4 rounded-2xl border flex flex-col justify-between transition-all"
              :class="client.isActive ? 'bg-white border-slate-200/90' : 'bg-slate-100/70 border-slate-200/50 opacity-60'"
            >
              <div>
                <div class="h-24 rounded-xl bg-slate-50 border border-slate-200/60 flex items-center justify-center p-4 mb-3 relative">
                  <img :src="client.src" :alt="client.name" class="max-h-14 max-w-[160px] object-contain" />
                  <div class="absolute top-2 right-2 flex items-center gap-1">
                    <button
                      type="button"
                      class="icon-action-btn"
                      :disabled="idx === 0"
                      @click="moveItem('clients', idx, -1)"
                    >
                      <i class="fa-solid fa-chevron-left text-[10px]"></i>
                    </button>
                    <button
                      type="button"
                      class="icon-action-btn"
                      :disabled="idx === clientsList.length - 1"
                      @click="moveItem('clients', idx, 1)"
                    >
                      <i class="fa-solid fa-chevron-right text-[10px]"></i>
                    </button>
                  </div>
                </div>
                <h3 class="font-bold text-slate-900 text-sm">{{ client.name }}</h3>
                <div class="text-xs text-[#1472FF] font-medium mt-0.5">
                  Hover Label: {{ client.shortName || client.name }}
                </div>
                <div class="text-[11px] text-slate-400 mt-0.5">
                  Website: {{ client.url ? `https://${client.url}` : 'Tidak ada link eksternal' }}
                </div>
              </div>

              <div class="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <button
                  type="button"
                  class="font-semibold cursor-pointer"
                  :class="client.isActive ? 'text-emerald-600' : 'text-slate-400'"
                  @click="toggleItemActive('clients', client)"
                >
                  {{ client.isActive ? 'Aktif' : 'Disembunyikan' }}
                </button>
                <div class="flex items-center gap-3">
                  <button
                    type="button"
                    class="text-[#1472FF] hover:underline font-bold cursor-pointer"
                    @click="openClientModal(client)"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    class="text-red-500 hover:underline font-semibold cursor-pointer"
                    @click="deleteCollectionItem('clients', client.id, client.name)"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Testimonials Section -->
        <div class="admin-card p-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 class="text-lg font-bold text-slate-900">Ulasan &amp; Testimoni Klien</h2>
              <p class="text-xs text-slate-500">Tampil pada bento grid di dalam sheet Our Clients.</p>
            </div>
            <button
              type="button"
              class="px-4 py-2.5 rounded-xl bg-[#1472FF] hover:bg-[#0f5ed6] text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer shrink-0"
              @click="openTestimonialModal()"
            >
              <i class="fa-solid fa-plus"></i>
              <span>Tambah Testimoni</span>
            </button>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div
              v-for="item in testimonialsList"
              :key="item.id"
              class="p-5 rounded-2xl border flex flex-col justify-between"
              :class="item.isActive ? 'bg-white border-slate-200/90' : 'bg-slate-100/70 border-slate-200/50 opacity-60'"
            >
              <div>
                <div class="flex items-center justify-between mb-3">
                  <div class="flex items-center gap-2.5">
                    <div class="w-9 h-9 rounded-full bg-blue-50 text-[#1472FF] font-bold text-sm flex items-center justify-center">
                      {{ item.initial }}
                    </div>
                    <div>
                      <h3 class="font-bold text-slate-900 text-sm">{{ item.author }}</h3>
                      <div class="text-[11px] text-slate-500">{{ item.role }}</div>
                    </div>
                  </div>
                  <span
                    v-if="item.large"
                    class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#1472FF]/10 text-[#1472FF]"
                  >
                    Lebar Penuh (2 Kolom)
                  </span>
                </div>
                <p class="text-xs text-slate-600 italic leading-relaxed mb-4">"{{ item.review }}"</p>
              </div>

              <div class="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <button
                  type="button"
                  class="font-semibold cursor-pointer"
                  :class="item.isActive ? 'text-emerald-600' : 'text-slate-400'"
                  @click="toggleItemActive('testimonials', item)"
                >
                  {{ item.isActive ? 'Aktif' : 'Nonaktif' }}
                </button>
                <div class="flex items-center gap-3">
                  <button
                    type="button"
                    class="text-[#1472FF] hover:underline font-bold cursor-pointer"
                    @click="openTestimonialModal(item)"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    class="text-red-500 hover:underline font-semibold cursor-pointer"
                    @click="deleteCollectionItem('testimonials', item.id, item.author)"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ─────────────────────────────────────────────────────────────────
           TAB 6: PORTOFOLIO PROYEK
           ───────────────────────────────────────────────────────────────── -->
      <div v-else-if="activeTab === 'projects'" class="space-y-6">
        <div class="admin-card p-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 class="text-lg font-bold text-slate-900">Portofolio Proyek &amp; Studi Kasus</h2>
              <p class="text-xs text-slate-500">
                Kelola daftar proyek di halaman <code>/portfolio</code>, lengkap dengan screenshot, kategori filter, metrik, dan tech stack.
              </p>
            </div>
            <button
              type="button"
              class="px-4 py-2.5 rounded-xl bg-[#1472FF] hover:bg-[#0f5ed6] text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer shrink-0"
              @click="openProjectModal()"
            >
              <i class="fa-solid fa-plus"></i>
              <span>Tambah Proyek Baru</span>
            </button>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <div
              v-for="(proj, idx) in projectsList"
              :key="proj.id"
              class="rounded-2xl border overflow-hidden flex flex-col justify-between transition-all"
              :class="proj.isActive ? 'bg-white border-slate-200/90' : 'bg-slate-100/70 border-slate-200/50 opacity-60'"
            >
              <div>
                <!-- Preview Header -->
                <div class="h-40 relative overflow-hidden p-4 flex flex-col justify-between" :style="{ background: proj.previewBg }">
                  <img
                    v-if="proj.image"
                    :src="proj.image"
                    :alt="proj.title"
                    class="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-luminosity"
                  />
                  <div class="relative z-10 flex items-center justify-between">
                    <span class="px-2.5 py-1 rounded-full text-[10px] font-bold bg-white/90 text-[#1472FF]">
                      {{ proj.group }}
                    </span>
                    <div class="flex items-center gap-1">
                      <button
                        type="button"
                        class="w-7 h-7 rounded-lg bg-white/90 text-slate-700 flex items-center justify-center text-[10px] cursor-pointer disabled:opacity-40"
                        :disabled="idx === 0"
                        @click="moveItem('projects', idx, -1)"
                      >
                        <i class="fa-solid fa-chevron-left"></i>
                      </button>
                      <button
                        type="button"
                        class="w-7 h-7 rounded-lg bg-white/90 text-slate-700 flex items-center justify-center text-[10px] cursor-pointer disabled:opacity-40"
                        :disabled="idx === projectsList.length - 1"
                        @click="moveItem('projects', idx, 1)"
                      >
                        <i class="fa-solid fa-chevron-right"></i>
                      </button>
                    </div>
                  </div>

                  <div class="relative z-10 flex items-center justify-between">
                    <span class="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-slate-900/75 text-white backdrop-blur-xs">
                      <i :class="proj.icon" class="mr-1 text-[#00d2ff]"></i>
                      {{ proj.metric }}
                    </span>
                    <span class="text-[11px] font-mono text-white/80">{{ proj.category }}</span>
                  </div>
                </div>

                <!-- Body -->
                <div class="p-4">
                  <h3 class="font-bold text-slate-900 text-base mb-1">{{ proj.title }}</h3>
                  <p class="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-3">{{ proj.desc }}</p>
                  <div class="flex flex-wrap gap-1.5">
                    <span
                      v-for="tech in proj.stack"
                      :key="tech"
                      class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-semibold"
                    >
                      {{ tech }}
                    </span>
                  </div>
                </div>
              </div>

              <div class="px-4 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs">
                <button
                  type="button"
                  class="font-semibold cursor-pointer"
                  :class="proj.isActive ? 'text-emerald-600' : 'text-slate-400'"
                  @click="toggleItemActive('projects', proj)"
                >
                  {{ proj.isActive ? 'Aktif' : 'Disembunyikan' }}
                </button>
                <div class="flex items-center gap-3">
                  <button
                    type="button"
                    class="text-[#1472FF] hover:underline font-bold cursor-pointer"
                    @click="openProjectModal(proj)"
                  >
                    Edit Proyek
                  </button>
                  <button
                    type="button"
                    class="text-red-500 hover:underline font-semibold cursor-pointer"
                    @click="deleteCollectionItem('projects', proj.id, proj.title)"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ─────────────────────────────────────────────────────────────────
           TAB 7: PAKET HOSTING & PRICING
           ───────────────────────────────────────────────────────────────── -->
      <div v-else-if="activeTab === 'pricing'" class="space-y-6">
        <div class="admin-card p-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 class="text-lg font-bold text-slate-900">Paket Cloud Hosting &amp; Deployment</h2>
              <p class="text-xs text-slate-500">
                Kelola harga, checklist fitur (termasuk/tidak termasuk), catatan tambahan, dan tombol pemesanan WhatsApp di halaman <code>/pricing</code>.
              </p>
            </div>
            <button
              type="button"
              class="px-4 py-2.5 rounded-xl bg-[#1472FF] hover:bg-[#0f5ed6] text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer shrink-0"
              @click="openPricingModal()"
            >
              <i class="fa-solid fa-plus"></i>
              <span>Tambah Paket Baru</span>
            </button>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div
              v-for="(plan, idx) in pricingList"
              :key="plan.id"
              class="p-5 rounded-2xl border flex flex-col justify-between transition-all"
              :class="[
                plan.popular ? 'border-[#1472FF] bg-blue-50/20 shadow-md' : 'bg-white border-slate-200/90',
                !plan.isActive && 'opacity-60'
              ]"
            >
              <div>
                <div class="flex items-center justify-between gap-2 mb-3">
                  <span class="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#1472FF]/10 text-[#1472FF]">
                    {{ plan.badge }}
                  </span>
                  <div class="flex items-center gap-1">
                    <span
                      v-if="plan.popular"
                      class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#1472FF] text-white mr-1"
                    >
                      Paling Laris
                    </span>
                    <button
                      type="button"
                      class="icon-action-btn"
                      :disabled="idx === 0"
                      @click="moveItem('pricing', idx, -1)"
                    >
                      <i class="fa-solid fa-chevron-left text-[10px]"></i>
                    </button>
                    <button
                      type="button"
                      class="icon-action-btn"
                      :disabled="idx === pricingList.length - 1"
                      @click="moveItem('pricing', idx, 1)"
                    >
                      <i class="fa-solid fa-chevron-right text-[10px]"></i>
                    </button>
                  </div>
                </div>

                <h3 class="text-xl font-bold text-slate-900">{{ plan.title }}</h3>
                <div class="my-3 flex items-baseline gap-1">
                  <span class="text-xs font-bold text-[#1472FF]">Rp</span>
                  <span class="text-3xl font-bold text-slate-900">{{ plan.price }}</span>
                  <span class="text-xs text-slate-400">/ project</span>
                </div>
                <p class="text-xs text-slate-600 leading-relaxed mb-4">{{ plan.description }}</p>

                <ul class="space-y-2 mb-4 border-t border-slate-200/60 pt-3">
                  <li
                    v-for="(feat, fIdx) in plan.features"
                    :key="fIdx"
                    class="flex items-center gap-2 text-xs"
                  >
                    <i
                      :class="
                        feat.included
                          ? 'fa-solid fa-circle-check text-[#1472FF]'
                          : 'fa-solid fa-circle-xmark text-slate-300'
                      "
                    ></i>
                    <span :class="feat.included ? 'text-slate-700 font-medium' : 'text-slate-400 line-through'">
                      {{ feat.text }}
                    </span>
                  </li>
                </ul>

                <p v-if="plan.note" class="text-[11px] text-slate-500 italic bg-slate-100 p-2.5 rounded-xl mb-4">
                  {{ plan.note }}
                </p>
              </div>

              <div class="pt-3 border-t border-slate-200/70 flex items-center justify-between text-xs">
                <button
                  type="button"
                  class="font-semibold cursor-pointer"
                  :class="plan.isActive ? 'text-emerald-600' : 'text-slate-400'"
                  @click="toggleItemActive('pricing', plan)"
                >
                  {{ plan.isActive ? 'Aktif' : 'Disembunyikan' }}
                </button>
                <div class="flex items-center gap-3">
                  <button
                    type="button"
                    class="text-[#1472FF] hover:underline font-bold cursor-pointer"
                    @click="openPricingModal(plan)"
                  >
                    Edit Paket
                  </button>
                  <button
                    type="button"
                    class="text-red-500 hover:underline font-semibold cursor-pointer"
                    @click="deleteCollectionItem('pricing', plan.id, plan.title)"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ─────────────────────────────────────────────────────────────────
           TAB 8: INBOX PESAN MASUK (CONTACT SHEET)
           ───────────────────────────────────────────────────────────────── -->
      <div v-else-if="activeTab === 'messages'" class="space-y-6">
        <div class="admin-card p-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 class="text-lg font-bold text-slate-900">Kotak Masuk Pesan Klien</h2>
              <p class="text-xs text-slate-500">
                Seluruh pesan yang dikirim pengunjung melalui formulir Hubungi Kami tersimpan secara otomatis di sini.
              </p>
            </div>
            <div class="flex items-center gap-2">
              <button
                v-for="flt in ['all', 'unread', 'read']"
                :key="flt"
                type="button"
                class="px-3.5 py-1.5 rounded-xl text-xs font-bold capitalize cursor-pointer"
                :class="
                  messageFilter === flt
                    ? 'bg-[#1472FF] text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                "
                @click="messageFilter = flt as any"
              >
                {{ flt === 'all' ? 'Semua' : flt === 'unread' ? 'Belum Dibaca' : 'Sudah Dibaca' }}
              </button>
            </div>
          </div>

          <div v-if="filteredMessages.length === 0" class="py-14 text-center text-sm text-slate-400">
            Tidak ada pesan pada kategori ini.
          </div>

          <div v-else class="space-y-3.5">
            <div
              v-for="msg in filteredMessages"
              :key="msg.id"
              class="p-5 rounded-2xl border transition-all"
              :class="
                msg.status === 'unread'
                  ? 'bg-blue-50/40 border-[#1472FF]/35 shadow-xs'
                  : 'bg-white border-slate-200/80'
              "
            >
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-200/60">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-xl bg-[#1472FF]/10 text-[#1472FF] font-bold text-sm flex items-center justify-center shrink-0">
                    {{ msg.name.slice(0, 2).toUpperCase() }}
                  </div>
                  <div>
                    <div class="flex items-center gap-2">
                      <h3 class="font-bold text-slate-900 text-sm">{{ msg.name }}</h3>
                      <span
                        class="px-2 py-0.5 rounded-full text-[10px] font-bold"
                        :class="
                          msg.status === 'unread'
                            ? 'bg-[#1472FF] text-white'
                            : 'bg-slate-200 text-slate-700'
                        "
                      >
                        {{ msg.status === 'unread' ? 'BARU' : 'DIBACA' }}
                      </span>
                    </div>
                    <div class="text-xs text-slate-500">{{ msg.email }}</div>
                  </div>
                </div>
                <div class="text-[11px] text-slate-400 font-mono">
                  {{ formatDate(msg.createdAt) }}
                </div>
              </div>

              <p class="text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line mb-4">
                {{ msg.message }}
              </p>

              <div class="flex flex-wrap items-center justify-between gap-2 pt-2">
                <div class="flex items-center gap-2">
                  <a
                    :href="`mailto:${msg.email}?subject=Re: Konsultasi Proyek iCraft Digital Service`"
                    class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold inline-flex items-center gap-1.5"
                    @click="markMessageStatus(msg, 'read')"
                  >
                    <i class="fa-solid fa-reply text-[10px]"></i>
                    <span>Balas via Email</span>
                  </a>
                  <button
                    v-if="msg.status === 'unread'"
                    type="button"
                    class="px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-semibold cursor-pointer"
                    @click="markMessageStatus(msg, 'read')"
                  >
                    <i class="fa-solid fa-check mr-1"></i>
                    Tandai Sudah Dibaca
                  </button>
                  <button
                    v-else
                    type="button"
                    class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold cursor-pointer"
                    @click="markMessageStatus(msg, 'unread')"
                  >
                    Tandai Belum Dibaca
                  </button>
                </div>

                <button
                  type="button"
                  class="text-xs text-red-500 hover:underline font-semibold cursor-pointer"
                  @click="deleteCollectionItem('messages', msg.id, `pesan dari ${msg.name}`)"
                >
                  <i class="fa-regular fa-trash-can mr-1"></i>
                  Hapus Pesan
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ─────────────────────────────────────────────────────────────────
           TAB 9: AKUN ADMIN & KEAMANAN
           ───────────────────────────────────────────────────────────────── -->
      <div v-else-if="activeTab === 'account'" class="max-w-[640px]">
        <form class="admin-card p-6 space-y-4" @submit.prevent="saveAccount">
          <h2 class="text-lg font-bold text-slate-900 mb-1">Pengaturan Akun Administrator</h2>
          <p class="text-xs text-slate-500 mb-4">
            Perbarui nama tampilan, alamat email login, atau kata sandi akun admin Anda.
          </p>

          <div>
            <label class="admin-label">Nama Lengkap Admin</label>
            <input v-model="accountForm.name" type="text" required class="admin-field" />
          </div>

          <div>
            <label class="admin-label">Email Login Admin</label>
            <input v-model="accountForm.email" type="email" required class="admin-field" />
          </div>

          <div class="pt-4 border-t border-slate-200/80">
            <h3 class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
              Ubah Password (Opsional — Kosongkan jika tidak ingin mengubah)
            </h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="admin-label">Password Saat Ini</label>
                <input
                  v-model="accountForm.currentPassword"
                  type="password"
                  placeholder="••••••••"
                  class="admin-field"
                />
              </div>
              <div>
                <label class="admin-label">Password Baru</label>
                <input
                  v-model="accountForm.newPassword"
                  type="password"
                  placeholder="Minimal 6 karakter"
                  class="admin-field"
                />
              </div>
            </div>
          </div>

          <div class="pt-3 flex justify-end">
            <button
              type="submit"
              :disabled="savingAccount"
              class="px-5 py-2.5 rounded-xl bg-[#1472FF] hover:bg-[#0f5ed6] text-white text-xs font-bold cursor-pointer"
            >
              {{ savingAccount ? 'Menyimpan...' : 'Simpan Perubahan Akun' }}
            </button>
          </div>
        </form>
      </div>
    </main>

    <!-- ═══════════════════════════════════════════════════════════════════
         UNIVERSAL MODAL EDITOR FOR ALL COLLECTIONS
         ═══════════════════════════════════════════════════════════════════ -->
    <div
      v-if="modal.open"
      class="fixed inset-0 z-[999] bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      @click.self="closeModal"
    >
      <div class="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-[680px] max-h-[90vh] overflow-y-auto p-6 sm:p-8">
        <div class="flex items-center justify-between pb-4 mb-5 border-b border-slate-200/80">
          <h3 class="text-lg font-bold text-slate-900 font-['Fredoka',sans-serif]">
            {{ modal.title }}
          </h3>
          <button
            type="button"
            class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center cursor-pointer"
            @click="closeModal"
          >
            <i class="fa-solid fa-xmark text-xs"></i>
          </button>
        </div>

        <!-- 1. PILLAR FORM -->
        <form v-if="modal.type === 'pillars'" class="space-y-4" @submit.prevent="submitModal">
          <div class="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div>
              <label class="admin-label">Huruf Pilar</label>
              <input v-model="modal.form.letter" type="text" maxlength="2" required class="admin-field font-mono font-bold text-center" placeholder="I" />
            </div>
            <div class="sm:col-span-3">
              <label class="admin-label">Nama Pilar</label>
              <input v-model="modal.form.title" type="text" required class="admin-field" placeholder="Innovative" />
            </div>
          </div>
          <div>
            <label class="admin-label">Deskripsi Komitmen Pilar</label>
            <textarea v-model="modal.form.desc" rows="3" required class="admin-field"></textarea>
          </div>
          <div class="flex justify-end gap-2 pt-3">
            <button type="button" class="btn-secondary" @click="closeModal">Batal</button>
            <button type="submit" class="btn-primary">Simpan Pilar</button>
          </div>
        </form>

        <!-- 2. STRENGTH FORM -->
        <form v-else-if="modal.type === 'strengths'" class="space-y-4" @submit.prevent="submitModal">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="admin-label">Judul Keunggulan</label>
              <input v-model="modal.form.title" type="text" required class="admin-field" placeholder="Ultra-Low Latency" />
            </div>
            <div>
              <label class="admin-label">Tag Kategori</label>
              <input v-model="modal.form.tag" type="text" required class="admin-field" placeholder="Performance" />
            </div>
          </div>
          <div>
            <label class="admin-label">Class Icon FontAwesome</label>
            <input v-model="modal.form.icon" type="text" required class="admin-field font-mono" placeholder="fa-solid fa-bolt" />
          </div>
          <div>
            <label class="admin-label">Deskripsi Keunggulan</label>
            <textarea v-model="modal.form.desc" rows="3" required class="admin-field"></textarea>
          </div>
          <div class="flex justify-end gap-2 pt-3">
            <button type="button" class="btn-secondary" @click="closeModal">Batal</button>
            <button type="submit" class="btn-primary">Simpan Keunggulan</button>
          </div>
        </form>

        <!-- 3. TEAM MEMBER FORM (WITH ID CARD TOGGLE & DIRECT IMAGE UPLOAD) -->
        <form v-else-if="modal.type === 'team'" class="space-y-4" @submit.prevent="submitModal">
          <div class="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div>
              <label class="admin-label">Inisial (2 Huruf)</label>
              <input v-model="modal.form.initial" type="text" maxlength="3" required class="admin-field text-center font-bold" placeholder="MI" />
            </div>
            <div class="sm:col-span-2">
              <label class="admin-label">Nama Lengkap</label>
              <input v-model="modal.form.name" type="text" required class="admin-field" placeholder="Muhammad Irsyaad Fatahilah" />
            </div>
            <div>
              <label class="admin-label">Nama Pendek (Tab)</label>
              <input v-model="modal.form.shortName" type="text" required class="admin-field" placeholder="M. Irsyaad" />
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div class="sm:col-span-2">
              <label class="admin-label">Jabatan Lengkap (Tampil Saat Kartu Terbuka)</label>
              <input v-model="modal.form.role" type="text" required class="admin-field" placeholder="Chief Executive Officer (CEO)" />
            </div>
            <div>
              <label class="admin-label">Jabatan Singkat</label>
              <input v-model="modal.form.shortRole" type="text" required class="admin-field" placeholder="CEO / Crafter" />
            </div>
          </div>

          <!-- Photo / 3D ID Card Upload Box -->
          <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <label class="admin-label mb-0">Foto Profil / 3D ID Card</label>
                <p class="text-[11px] text-slate-500">Unggah gambar langsung (PNG/JPG/WEBP) atau masukkan path URL.</p>
              </div>
              <label class="px-3.5 py-2 rounded-xl bg-[#1472FF] hover:bg-[#0f5ed6] text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer shrink-0">
                <i :class="uploadingFile ? 'fa-solid fa-circle-notch fa-spin' : 'fa-solid fa-cloud-arrow-up'"></i>
                <span>{{ uploadingFile ? 'Mengunggah...' : 'Upload Foto / ID Card' }}</span>
                <input type="file" accept="image/*" class="hidden" @change="handleFileUpload($event, 'team', 'photo')" />
              </label>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
              <div class="sm:col-span-2">
                <input v-model="modal.form.photo" type="text" class="admin-field" placeholder="/images/team/id-irsyaad.png (Kosongkan jika menyusul)" />
              </div>
              <label class="flex items-center gap-2.5 p-2.5 rounded-xl bg-white border border-slate-200 cursor-pointer">
                <input v-model="modal.form.isIdCard" type="checkbox" class="w-4 h-4 accent-[#1472FF]" />
                <span class="text-xs font-bold text-slate-800">Format 3D ID Card</span>
              </label>
            </div>
          </div>

          <div>
            <label class="admin-label">Biografi / Deskripsi Peran</label>
            <textarea v-model="modal.form.bio" rows="3" required class="admin-field"></textarea>
          </div>

          <div>
            <label class="admin-label">Keahlian / Spesialisasi (Pisahkan dengan koma)</label>
            <input
              v-model="modal.form.skillsText"
              type="text"
              class="admin-field"
              placeholder="Executive Leadership, Product Vision, Strategic Partnership"
            />
          </div>

          <div class="flex justify-end gap-2 pt-3">
            <button type="button" class="btn-secondary" @click="closeModal">Batal</button>
            <button type="submit" class="btn-primary">Simpan Anggota Tim</button>
          </div>
        </form>

        <!-- 4. CLIENT FORM (WITH DIRECT LOGO UPLOAD) -->
        <form v-else-if="modal.type === 'clients'" class="space-y-4" @submit.prevent="submitModal">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="admin-label">Nama Resmi Perusahaan Klien</label>
              <input v-model="modal.form.name" type="text" required class="admin-field" placeholder="PT. Kereta Api Indonesia (Persero)" />
            </div>
            <div>
              <label class="admin-label">Nama Saat Hover (Tooltip)</label>
              <input v-model="modal.form.shortName" type="text" required class="admin-field" placeholder="PT. Kereta Api Indonesia" />
            </div>
          </div>

          <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
            <div class="flex items-center justify-between">
              <label class="admin-label mb-0">File Logo Klien (Transparan PNG/WEBP/SVG)</label>
              <label class="px-3.5 py-2 rounded-xl bg-[#1472FF] text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer">
                <i :class="uploadingFile ? 'fa-solid fa-circle-notch fa-spin' : 'fa-solid fa-upload'"></i>
                <span>{{ uploadingFile ? 'Mengunggah...' : 'Upload Logo' }}</span>
                <input type="file" accept="image/*" class="hidden" @change="handleFileUpload($event, 'clients', 'src')" />
              </label>
            </div>
            <input v-model="modal.form.src" type="text" required class="admin-field" placeholder="/images/clients/kai.png" />
          </div>

          <div>
            <label class="admin-label">Domain Website Klien (Tanpa https:// — Kosongkan jika tidak ada)</label>
            <input v-model="modal.form.url" type="text" class="admin-field" placeholder="kai.id" />
          </div>

          <div class="flex justify-end gap-2 pt-3">
            <button type="button" class="btn-secondary" @click="closeModal">Batal</button>
            <button type="submit" class="btn-primary">Simpan Klien</button>
          </div>
        </form>

        <!-- 5. TESTIMONIAL FORM -->
        <form v-else-if="modal.type === 'testimonials'" class="space-y-4" @submit.prevent="submitModal">
          <div class="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div>
              <label class="admin-label">Inisial</label>
              <input v-model="modal.form.initial" type="text" maxlength="2" required class="admin-field text-center font-bold" placeholder="S" />
            </div>
            <div class="sm:col-span-3">
              <label class="admin-label">Nama Pemberi Testimoni</label>
              <input v-model="modal.form.author" type="text" required class="admin-field" placeholder="Sarah Jenkins" />
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
            <div class="sm:col-span-2">
              <label class="admin-label">Jabatan &amp; Perusahaan</label>
              <input v-model="modal.form.role" type="text" required class="admin-field" placeholder="CTO, CloudTech Solutions" />
            </div>
            <label class="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
              <input v-model="modal.form.large" type="checkbox" class="w-4 h-4 accent-[#1472FF]" />
              <span class="text-xs font-bold text-slate-800">Kartu Utama Lebar</span>
            </label>
          </div>
          <div>
            <label class="admin-label">Isi Testimoni / Review</label>
            <textarea v-model="modal.form.review" rows="4" required class="admin-field"></textarea>
          </div>
          <div class="flex justify-end gap-2 pt-3">
            <button type="button" class="btn-secondary" @click="closeModal">Batal</button>
            <button type="submit" class="btn-primary">Simpan Testimoni</button>
          </div>
        </form>

        <!-- 6. PROJECT PORTFOLIO FORM -->
        <form v-else-if="modal.type === 'projects'" class="space-y-4" @submit.prevent="submitModal">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="admin-label">Judul Proyek</label>
              <input v-model="modal.form.title" type="text" required class="admin-field" placeholder="SIMAK — Monitoring Akademik" />
            </div>
            <div>
              <label class="admin-label">Grup Filter Tab</label>
              <input
                v-model="modal.form.group"
                type="text"
                list="project-groups"
                required
                class="admin-field"
                placeholder="Enterprise & Instansi"
              />
              <datalist id="project-groups">
                <option value="Enterprise & Instansi" />
                <option value="Skripsi & Akademik" />
                <option value="Bisnis & UMKM" />
                <option value="Startup & IoT" />
              </datalist>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label class="admin-label">Sub-Kategori Badge</label>
              <input v-model="modal.form.category" type="text" required class="admin-field" placeholder="EdTech / Sistem Informasi" />
            </div>
            <div>
              <label class="admin-label">Highlight Metrik</label>
              <input v-model="modal.form.metric" type="text" required class="admin-field" placeholder="Multi-Role Monitoring" />
            </div>
            <div>
              <label class="admin-label">Icon FontAwesome</label>
              <input v-model="modal.form.icon" type="text" required class="admin-field font-mono" placeholder="fa-solid fa-chart-line" />
            </div>
          </div>

          <!-- Project Screenshot Upload -->
          <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
            <div class="flex items-center justify-between">
              <label class="admin-label mb-0">Screenshot / Preview Proyek (Opsional)</label>
              <label class="px-3.5 py-2 rounded-xl bg-[#1472FF] text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer">
                <i :class="uploadingFile ? 'fa-solid fa-circle-notch fa-spin' : 'fa-solid fa-upload'"></i>
                <span>{{ uploadingFile ? 'Mengunggah...' : 'Upload Gambar Proyek' }}</span>
                <input type="file" accept="image/*" class="hidden" @change="handleFileUpload($event, 'projects', 'image')" />
              </label>
            </div>
            <input v-model="modal.form.image" type="text" class="admin-field" placeholder="/images/projects/simak-monitoring.webp" />
          </div>

          <div>
            <label class="admin-label">Deskripsi Proyek</label>
            <textarea v-model="modal.form.desc" rows="3" required class="admin-field"></textarea>
          </div>

          <div>
            <label class="admin-label">Tech Stack (Pisahkan dengan koma)</label>
            <input v-model="modal.form.stackText" type="text" required class="admin-field" placeholder="Nuxt / Vue, REST API, Cloud Hosting" />
          </div>

          <div>
            <label class="admin-label">URL Demo / Tautan Diskusi Proyek (Opsional — Default ke WhatsApp)</label>
            <input v-model="modal.form.demoUrl" type="text" class="admin-field" placeholder="https://wa.me/6285174264123" />
          </div>

          <div class="flex justify-end gap-2 pt-3">
            <button type="button" class="btn-secondary" @click="closeModal">Batal</button>
            <button type="submit" class="btn-primary">Simpan Proyek</button>
          </div>
        </form>

        <!-- 7. PRICING PLAN FORM (WITH DYNAMIC FEATURE CHECKLIST EDITOR) -->
        <form v-else-if="modal.type === 'pricing'" class="space-y-4" @submit.prevent="submitModal">
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div class="sm:col-span-2">
              <label class="admin-label">Nama Paket Hosting</label>
              <input v-model="modal.form.title" type="text" required class="admin-field" placeholder="Terima Beres (Skripsi)" />
            </div>
            <div>
              <label class="admin-label">Harga (Teks Singkat)</label>
              <input v-model="modal.form.price" type="text" required class="admin-field font-bold" placeholder="200rb" />
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
            <div class="sm:col-span-2">
              <label class="admin-label">Label Badge Atas</label>
              <input v-model="modal.form.badge" type="text" required class="admin-field" placeholder="Full Managed • Sidang Ready" />
            </div>
            <label class="flex items-center gap-2.5 p-3 rounded-xl bg-blue-50 border border-[#1472FF]/30 cursor-pointer">
              <input v-model="modal.form.popular" type="checkbox" class="w-4 h-4 accent-[#1472FF]" />
              <span class="text-xs font-bold text-[#1472FF]">Paket Paling Laris</span>
            </label>
          </div>

          <div>
            <label class="admin-label">Deskripsi Singkat Paket</label>
            <textarea v-model="modal.form.description" rows="2" required class="admin-field"></textarea>
          </div>

          <!-- Dynamic Features Checklist -->
          <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5">
            <div class="flex items-center justify-between mb-1">
              <label class="admin-label mb-0">Daftar Fitur Paket (Checklist)</label>
              <button
                type="button"
                class="text-xs font-bold text-[#1472FF] hover:underline cursor-pointer"
                @click="modal.form.features.push({ text: '', included: true })"
              >
                + Tambah Baris Fitur
              </button>
            </div>

            <div
              v-for="(feat, fIdx) in modal.form.features"
              :key="fIdx"
              class="flex items-center gap-2"
            >
              <label class="flex items-center gap-1.5 px-2.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold cursor-pointer shrink-0">
                <input v-model="feat.included" type="checkbox" class="accent-[#1472FF]" />
                <span :class="feat.included ? 'text-emerald-600' : 'text-slate-400'">
                  {{ feat.included ? 'Termasuk' : 'Silang' }}
                </span>
              </label>
              <input
                v-model="feat.text"
                type="text"
                required
                class="admin-field"
                placeholder="Nama fitur layanan..."
              />
              <button
                type="button"
                class="w-9 h-9 rounded-xl bg-red-50 text-red-500 hover:bg-red-100 flex items-center justify-center shrink-0 cursor-pointer"
                @click="modal.form.features.splice(fIdx, 1)"
              >
                <i class="fa-solid fa-xmark text-xs"></i>
              </button>
            </div>
          </div>

          <div>
            <label class="admin-label">Catatan Tambahan (Opsional)</label>
            <input v-model="modal.form.note" type="text" class="admin-field" placeholder="*Domain selain .my.id akan dikenakan biaya tambahan..." />
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="admin-label">Teks Tombol CTA</label>
              <input v-model="modal.form.ctaText" type="text" required class="admin-field" placeholder="Pesan Sekarang (PC)" />
            </div>
            <div>
              <label class="admin-label">Link Tombol CTA (WhatsApp / URL)</label>
              <input v-model="modal.form.ctaLink" type="text" required class="admin-field" />
            </div>
          </div>

          <div class="flex justify-end gap-2 pt-3">
            <button type="button" class="btn-secondary" @click="closeModal">Batal</button>
            <button type="submit" class="btn-primary">Simpan Paket Hosting</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'

definePageMeta({
  layout: false,
  middleware: 'admin-auth'
})

usePageSeo({
  title: 'Control Center — iCraft.DS Internal',
  description: 'Panel internal iCraft.DS.',
  noindex: true
})

const { refreshCms } = useCms()

type TabId = 'overview' | 'analytics' | 'settings' | 'pillars' | 'team' | 'clients' | 'projects' | 'pricing' | 'messages' | 'account'

const activeTab = ref<TabId>('overview')
const mobileMenuOpen = ref(false)
const loadingData = ref(false)
const savingSettings = ref(false)
const savingAccount = ref(false)
const uploadingFile = ref(false)
const messageFilter = ref<'all' | 'unread' | 'read'>('all')
const analyticsSourceFilter = ref<string>('all')

const analyticsData = reactive<{
  summary: any
  linkStats: any[]
  pageStats: any[]
  dailyTrend: any[]
  recentEvents: any[]
}>({
  summary: {
    totalClicks: 0,
    totalPageViews: 0,
    portalClicks: 0,
    portalPageViews: 0,
    todayClicks: 0,
    todayPageViews: 0,
    mobileClicks: 0,
    desktopClicks: 0,
    tabletClicks: 0
  },
  linkStats: [],
  pageStats: [],
  dailyTrend: [],
  recentEvents: []
})

const filteredLinkStats = computed(() => {
  const list = analyticsData.linkStats || []
  if (analyticsSourceFilter.value === 'all') return list
  if (analyticsSourceFilter.value === 'other') {
    return list.filter(i => i.sourcePath !== '/portal' && i.sourcePath !== '/')
  }
  return list.filter(i => i.sourcePath === analyticsSourceFilter.value)
})

function getTrendBarHeight(val: number): number {
  const maxVal = Math.max(
    1,
    ...(analyticsData.dailyTrend || []).map((d: any) => Math.max(d.clicks || 0, d.views || 0))
  )
  return Math.max(6, Math.round((val / maxVal) * 100))
}

const adminUser = ref<{ id: string; email: string; name: string; role: string } | null>(null)

const settingsForm = reactive<Record<string, any>>({
  companyName: '',
  legalName: '',
  brandShort: '',
  tagline: '',
  heroKicker: '',
  heroTitleLine1: '',
  heroTitleAccent: '',
  heroTitleLine2: '',
  heroLead: '',
  stat1Value: '',
  stat1Label: '',
  stat2Value: '',
  stat2Label: '',
  stat3Value: '',
  stat3Label: '',
  visionTitle: '',
  visionP1: '',
  visionP2: '',
  ctaBadge: '',
  ctaTitle: '',
  ctaDesc: '',
  email: '',
  phoneDisplay: '',
  whatsappNumber: '',
  address: '',
  locationShort: '',
  instagramUrl: '',
  githubUrl: '',
  linkedinUrl: '',
  buyMeACoffeeUrl: '',
  copyrightText: ''
})

const pillarsList = ref<any[]>([])
const strengthsList = ref<any[]>([])
const teamList = ref<any[]>([])
const clientsList = ref<any[]>([])
const testimonialsList = ref<any[]>([])
const projectsList = ref<any[]>([])
const pricingList = ref<any[]>([])
const messagesList = ref<any[]>([])

const accountForm = reactive({
  name: '',
  email: '',
  currentPassword: '',
  newPassword: ''
})

const toast = reactive({
  visible: false,
  message: '',
  type: 'success' as 'success' | 'error'
})

let toastTimer: ReturnType<typeof setTimeout> | null = null
function showToast(message: string, type: 'success' | 'error' = 'success') {
  toast.message = message
  toast.type = type
  toast.visible = true
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.visible = false
  }, 3200)
}

const unreadMessagesCount = computed(
  () => messagesList.value.filter(m => m.status === 'unread').length
)

const navTabs = computed(() => [
  {
    id: 'overview' as TabId,
    label: 'Ringkasan Utama',
    icon: 'fa-solid fa-gauge-high',
    title: 'Ringkasan Ekosistem Company Profile',
    subtitle: 'Pantau seluruh modul data dinamis PT. Nirmala Kreasi Bersama (iCraft.DS) dalam satu layar.'
  },
  {
    id: 'analytics' as TabId,
    label: 'Analitik Klik & Traffic',
    icon: 'fa-solid fa-chart-line',
    badge: analyticsData.summary?.totalClicks || 0,
    title: 'Analytical View — Klik Link & Kunjungan User',
    subtitle: 'Pantau jumlah tap per tombol dari halaman /portal maupun seluruh halaman website secara real-time.'
  },
  {
    id: 'settings' as TabId,
    label: 'Identitas & Footer',
    icon: 'fa-solid fa-sliders',
    title: 'Identitas Perusahaan, Visi & Footer',
    subtitle: 'Ubah informasi brand, angka pencapaian, kontak resmi, alamat kantor, dan sosial media.'
  },
  {
    id: 'pillars' as TabId,
    label: 'Pilar & Keunggulan',
    icon: 'fa-solid fa-shapes',
    badge: pillarsList.value.length,
    title: 'Enam Pilar iCraft & Keunggulan Teknis',
    subtitle: 'Kelola nilai komitmen I-C-R-A-F-T serta kartu keunggulan arsitektur kami.'
  },
  {
    id: 'team' as TabId,
    label: 'Tim & 3D ID Card',
    icon: 'fa-solid fa-id-badge',
    badge: teamList.value.length,
    title: 'Tim Arsitek & Kreator (3D ID Card)',
    subtitle: 'Unggah 3D ID Card baru, atur urutan anggota tim, jabatan, bio, dan keahlian.'
  },
  {
    id: 'clients' as TabId,
    label: 'Klien & Testimoni',
    icon: 'fa-solid fa-handshake',
    badge: clientsList.value.length,
    title: 'Mitra Klien Marquee & Ulasan',
    subtitle: 'Kelola logo berjalan tanpa bingkai (hover nama klien) beserta kartu testimoni.'
  },
  {
    id: 'projects' as TabId,
    label: 'Portofolio Proyek',
    icon: 'fa-solid fa-layer-group',
    badge: projectsList.value.length,
    title: 'Katalog Portofolio Karya Digital',
    subtitle: 'Tambah dan perbarui studi kasus proyek, screenshot, dan filter kategori.'
  },
  {
    id: 'pricing' as TabId,
    label: 'Paket Cloud Hosting',
    icon: 'fa-solid fa-server',
    badge: pricingList.value.length,
    title: 'Paket Cloud Hosting & Deployment',
    subtitle: 'Sesuaikan harga paket, fitur checklist centang/silang, dan tautan WhatsApp.'
  },
  {
    id: 'messages' as TabId,
    label: 'Inbox Pesan Masuk',
    icon: 'fa-solid fa-envelope-open-text',
    badge: unreadMessagesCount.value,
    title: 'Kotak Masuk Pesan Klien',
    subtitle: 'Pesan dan pertanyaan proyek yang dikirimkan pengunjung dari website.'
  },
  {
    id: 'account' as TabId,
    label: 'Akun Admin',
    icon: 'fa-solid fa-user-shield',
    title: 'Keamanan & Akun Administrator',
    subtitle: 'Kelola kredensial login untuk mengakses panel admin iCraft.DS.'
  }
])

const currentTabMeta = computed(() => navTabs.value.find(t => t.id === activeTab.value))

const overviewCards = computed(() => [
  {
    label: 'Anggota Tim & Kreator',
    count: teamList.value.length,
    sub: `${teamList.value.filter(t => t.isIdCard).length} menggunakan 3D ID Card`,
    icon: 'fa-solid fa-id-badge',
    tab: 'team' as TabId
  },
  {
    label: 'Klien & Mitra Resmi',
    count: clientsList.value.length,
    sub: `${testimonialsList.value.length} testimoni aktif`,
    icon: 'fa-solid fa-handshake',
    tab: 'clients' as TabId
  },
  {
    label: 'Portofolio Proyek',
    count: projectsList.value.length,
    sub: 'Tampil di halaman /portfolio',
    icon: 'fa-solid fa-layer-group',
    tab: 'projects' as TabId
  },
  {
    label: 'Pesan Masuk (Inbox)',
    count: messagesList.value.length,
    sub: `${unreadMessagesCount.value} pesan belum dibaca`,
    icon: 'fa-solid fa-envelope-open-text',
    tab: 'messages' as TabId
  }
])

const filteredMessages = computed(() => {
  if (messageFilter.value === 'all') return messagesList.value
  return messagesList.value.filter(m => m.status === messageFilter.value)
})

function selectTab(id: TabId) {
  activeTab.value = id
  mobileMenuOpen.value = false
}

async function loadAnalyticsData() {
  try {
    const res = await $fetch<any>('/api/analytics')
    if (res) {
      analyticsData.summary = res.summary || analyticsData.summary
      analyticsData.linkStats = res.linkStats || []
      analyticsData.pageStats = res.pageStats || []
      analyticsData.dailyTrend = res.dailyTrend || []
      analyticsData.recentEvents = res.recentEvents || []
    }
  } catch {
    // ignore if unauthorized
  }
}

async function resetAnalytics() {
  if (!confirm('Apakah Anda yakin ingin mereset seluruh counter klik dan log kunjungan ke 0?')) return
  try {
    await $fetch('/api/analytics/reset', { method: 'DELETE' })
    await loadAnalyticsData()
    showToast('Data analitik berhasil direset ke 0.')
  } catch {
    showToast('Gagal mereset data analitik.', 'error')
  }
}

async function loadAllCmsData() {
  loadingData.value = true
  try {
    const [meRes, cmsRes] = await Promise.all([
      $fetch<{ authenticated: boolean; user: any }>('/api/auth/me'),
      $fetch<any>('/api/cms?all=1'),
      loadAnalyticsData()
    ])

    if (meRes?.user) {
      adminUser.value = meRes.user
      accountForm.name = meRes.user.name
      accountForm.email = meRes.user.email
    }

    if (cmsRes) {
      Object.assign(settingsForm, cmsRes.settings || {})
      pillarsList.value = cmsRes.pillars || []
      strengthsList.value = cmsRes.strengths || []
      teamList.value = cmsRes.team || []
      clientsList.value = cmsRes.clients || []
      testimonialsList.value = cmsRes.testimonials || []
      projectsList.value = cmsRes.projects || []
      pricingList.value = cmsRes.pricing || []
      messagesList.value = cmsRes.messages || []
    }
  } catch (err: any) {
    showToast(err?.data?.statusMessage || 'Gagal memuat data CMS.', 'error')
  } finally {
    loadingData.value = false
  }
}

onMounted(() => {
  loadAllCmsData()
})

async function saveSettings() {
  savingSettings.value = true
  try {
    await $fetch('/api/cms/settings', {
      method: 'PUT',
      body: { ...settingsForm }
    })
    await refreshCms()
    showToast('Pengaturan global berhasil disimpan!')
  } catch (err: any) {
    showToast(err?.data?.statusMessage || 'Gagal menyimpan pengaturan.', 'error')
  } finally {
    savingSettings.value = false
  }
}

async function saveAccount() {
  savingAccount.value = true
  try {
    const res = await $fetch<{ user: any }>('/api/auth/account', {
      method: 'PUT',
      body: {
        name: accountForm.name,
        email: accountForm.email,
        currentPassword: accountForm.currentPassword || undefined,
        newPassword: accountForm.newPassword || undefined
      }
    })
    if (res?.user) {
      adminUser.value = res.user
    }
    accountForm.currentPassword = ''
    accountForm.newPassword = ''
    showToast('Profil akun admin berhasil diperbarui!')
  } catch (err: any) {
    showToast(err?.data?.statusMessage || 'Gagal memperbarui akun.', 'error')
  } finally {
    savingAccount.value = false
  }
}

async function handleLogout() {
  await $fetch('/api/auth/logout', { method: 'POST' })
  await navigateTo('/internal/login')
}

// ─────────────────────────────────────────────────────────────────
// COLLECTION ACTIONS: TOGGLE ACTIVE, REORDER, DELETE, MODAL CRUD
// ─────────────────────────────────────────────────────────────────
async function toggleItemActive(collection: string, item: any) {
  try {
    await $fetch(`/api/cms/${collection}/${item.id}`, {
      method: 'PUT',
      body: { isActive: !item.isActive }
    })
    await loadAllCmsData()
    await refreshCms()
    showToast(`Status visibilitas berhasil diperbarui.`)
  } catch {
    showToast('Gagal mengubah status item.', 'error')
  }
}

async function moveItem(collection: string, index: number, direction: -1 | 1) {
  const map: Record<string, any[]> = {
    pillars: pillarsList.value,
    strengths: strengthsList.value,
    team: teamList.value,
    clients: clientsList.value,
    testimonials: testimonialsList.value,
    projects: projectsList.value,
    pricing: pricingList.value
  }
  const list = map[collection]
  if (!list) return
  const targetIndex = index + direction
  if (targetIndex < 0 || targetIndex >= list.length) return

  const cloned = [...list]
  const temp = cloned[index]
  cloned[index] = cloned[targetIndex]
  cloned[targetIndex] = temp

  try {
    await $fetch(`/api/cms/${collection}/reorder`, {
      method: 'PUT',
      body: { ids: cloned.map(i => i.id) }
    })
    await loadAllCmsData()
    await refreshCms()
    showToast('Urutan berhasil diperbarui!')
  } catch {
    showToast('Gagal mengubah urutan.', 'error')
  }
}

async function deleteCollectionItem(collection: string, id: string, label: string) {
  if (!confirm(`Apakah Anda yakin ingin menghapus "${label}"?`)) return
  try {
    await $fetch<any>(`/api/cms/${collection}/${id}` as any, {
      method: 'DELETE'
    })
    await loadAllCmsData()
    await refreshCms()
    showToast(`"${label}" berhasil dihapus.`)
  } catch {
    showToast('Gagal menghapus item.', 'error')
  }
}

async function markMessageStatus(msg: any, status: 'unread' | 'read') {
  try {
    await $fetch(`/api/cms/messages/${msg.id}`, {
      method: 'PUT',
      body: { status }
    })
    await loadAllCmsData()
  } catch {
    showToast('Gagal memperbarui status pesan.', 'error')
  }
}

// ─────────────────────────────────────────────────────────────────
// MODAL STATE & HANDLERS
// ─────────────────────────────────────────────────────────────────
const modal = reactive({
  open: false,
  type: '' as string,
  editId: '' as string,
  title: '',
  form: {} as Record<string, any>
})

function closeModal() {
  modal.open = false
  modal.editId = ''
}

function openPillarModal(item?: any) {
  modal.type = 'pillars'
  modal.editId = item?.id || ''
  modal.title = item ? `Edit Pilar: ${item.title}` : 'Tambah Pilar iCraft Baru'
  modal.form = {
    letter: item?.letter || '',
    title: item?.title || '',
    desc: item?.desc || '',
    isActive: item ? item.isActive : true
  }
  modal.open = true
}

function openStrengthModal(item?: any) {
  modal.type = 'strengths'
  modal.editId = item?.id || ''
  modal.title = item ? `Edit Keunggulan: ${item.title}` : 'Tambah Keunggulan Teknis'
  modal.form = {
    icon: item?.icon || 'fa-solid fa-bolt',
    title: item?.title || '',
    desc: item?.desc || '',
    tag: item?.tag || 'Performance',
    isActive: item ? item.isActive : true
  }
  modal.open = true
}

function openTeamModal(item?: any) {
  modal.type = 'team'
  modal.editId = item?.id || ''
  modal.title = item ? `Edit Anggota Tim: ${item.name}` : 'Tambah Anggota Tim Baru'
  modal.form = {
    initial: item?.initial || '',
    name: item?.name || '',
    shortName: item?.shortName || '',
    role: item?.role || 'Crafter / Member iCraft',
    shortRole: item?.shortRole || 'Crafter',
    photo: item?.photo || '',
    isIdCard: item ? Boolean(item.isIdCard) : true,
    objectPosition: item?.objectPosition || 'center 20%',
    bio: item?.bio || '',
    skillsText: Array.isArray(item?.skills) ? item.skills.join(', ') : 'Fullstack Dev, System Integration',
    isActive: item ? item.isActive : true
  }
  modal.open = true
}

function openClientModal(item?: any) {
  modal.type = 'clients'
  modal.editId = item?.id || ''
  modal.title = item ? `Edit Klien: ${item.name}` : 'Tambah Mitra / Klien Baru'
  modal.form = {
    name: item?.name || '',
    shortName: item?.shortName || '',
    src: item?.src || '',
    url: item?.url || '',
    isActive: item ? item.isActive : true
  }
  modal.open = true
}

function openTestimonialModal(item?: any) {
  modal.type = 'testimonials'
  modal.editId = item?.id || ''
  modal.title = item ? `Edit Testimoni: ${item.author}` : 'Tambah Testimoni Klien'
  modal.form = {
    initial: item?.initial || '',
    author: item?.author || '',
    role: item?.role || '',
    review: item?.review || '',
    large: item ? Boolean(item.large) : false,
    isActive: item ? item.isActive : true
  }
  modal.open = true
}

function openProjectModal(item?: any) {
  modal.type = 'projects'
  modal.editId = item?.id || ''
  modal.title = item ? `Edit Proyek: ${item.title}` : 'Tambah Proyek Portofolio Baru'
  modal.form = {
    title: item?.title || '',
    category: item?.category || 'Web App / Enterprise',
    group: item?.group || 'Enterprise & Instansi',
    icon: item?.icon || 'fa-solid fa-layer-group',
    metric: item?.metric || 'Production Ready',
    desc: item?.desc || '',
    stackText: Array.isArray(item?.stack) ? item.stack.join(', ') : 'Nuxt 4, Tailwind CSS, Cloud Hosting',
    image: item?.image || '',
    demoUrl: item?.demoUrl || `https://wa.me/${settingsForm.whatsappNumber || '6285174264123'}`,
    orbGradient:
      item?.orbGradient || 'radial-gradient(circle at 30% 30%, #67e8f9 0%, #0284c7 50%, #1e3a8a 100%)',
    previewBg:
      item?.previewBg || 'linear-gradient(135deg, rgba(15, 23, 42, 0.88) 0%, rgba(20, 114, 255, 0.75) 100%)',
    isActive: item ? item.isActive : true
  }
  modal.open = true
}

function openPricingModal(item?: any) {
  modal.type = 'pricing'
  modal.editId = item?.id || ''
  modal.title = item ? `Edit Paket: ${item.title}` : 'Tambah Paket Hosting Baru'
  modal.form = {
    title: item?.title || '',
    badge: item?.badge || 'Cloud Deployment',
    price: item?.price || '200rb',
    description: item?.description || '',
    popular: item ? Boolean(item.popular) : false,
    features: Array.isArray(item?.features)
      ? item.features.map((f: any) => ({ text: f.text, included: Boolean(f.included) }))
      : [
          { text: 'Layanan Jasa Hosting s/d Jadi', included: true },
          { text: 'Domain Custom (.my.id / .biz.id)', included: true }
        ],
    note: item?.note || '',
    ctaText: item?.ctaText || 'Pesan Sekarang',
    ctaLink:
      item?.ctaLink ||
      `https://wa.me/${settingsForm.whatsappNumber || '6285174264123'}?text=Halo%20iCraft,%20saya%20ingin%20memesan%20paket%20hosting`,
    isActive: item ? item.isActive : true
  }
  modal.open = true
}

async function handleFileUpload(e: Event, folder: string, targetField: string) {
  const input = e.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return

  uploadingFile.value = true
  try {
    const fd = new FormData()
    fd.append('folder', folder)
    fd.append('file', file)

    const res = await $fetch<{ url: string }>('/api/upload', {
      method: 'POST',
      body: fd
    })
    if (res?.url) {
      modal.form[targetField] = res.url
      showToast('File gambar berhasil diunggah!')
    }
  } catch (err: any) {
    showToast(err?.data?.statusMessage || 'Gagal mengunggah gambar.', 'error')
  } finally {
    uploadingFile.value = false
    input.value = ''
  }
}

async function submitModal() {
  const payload = { ...modal.form }

  if (modal.type === 'team') {
    payload.skills = String(payload.skillsText || '')
      .split(',')
      .map(s => s.trim())
      .filter(Boolean)
    delete payload.skillsText
  }

  if (modal.type === 'projects') {
    payload.stack = String(payload.stackText || '')
      .split(',')
      .map(s => s.trim())
      .filter(Boolean)
    delete payload.stackText
  }

  if (modal.type === 'clients') {
    payload.url = payload.url && String(payload.url).trim() ? String(payload.url).trim().replace(/^https?:\/\//, '') : null
  }

  try {
    if (modal.editId) {
      await $fetch(`/api/cms/${modal.type}/${modal.editId}`, {
        method: 'PUT',
        body: payload
      })
      showToast('Data berhasil diperbarui!')
    } else {
      await $fetch(`/api/cms/${modal.type}`, {
        method: 'POST',
        body: payload
      })
      showToast('Data baru berhasil ditambahkan!')
    }
    closeModal()
    await loadAllCmsData()
    await refreshCms()
  } catch (err: any) {
    showToast(err?.data?.statusMessage || 'Gagal menyimpan data.', 'error')
  }
}

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  } catch {
    return iso
  }
}
</script>

<style scoped>
.admin-shell {
  font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
}

.admin-card {
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(226, 232, 240, 0.9);
  border-radius: 24px;
  box-shadow: 0 10px 30px rgba(15, 35, 75, 0.04);
}

.admin-label {
  display: block;
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: #475569;
  margin-bottom: 6px;
}

.admin-field {
  width: 100%;
  padding: 10px 14px;
  border-radius: 14px;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  font-size: 0.84rem;
  color: #0f172a;
  transition: all 0.2s ease;
}

.admin-field:focus {
  outline: none;
  border-color: #1472FF;
  box-shadow: 0 0 0 3px rgba(20, 114, 255, 0.12);
}

.icon-action-btn {
  width: 26px;
  height: 26px;
  border-radius: 8px;
  background: #f1f5f9;
  color: #475569;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.15s ease;
}

.icon-action-btn:hover:not(:disabled) {
  background: #1472FF;
  color: #ffffff;
}

.icon-action-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.btn-primary {
  padding: 10px 20px;
  border-radius: 14px;
  background: #1472FF;
  color: #ffffff;
  font-size: 0.82rem;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.2s ease;
}

.btn-primary:hover {
  background: #0f5ed6;
}

.btn-secondary {
  padding: 10px 18px;
  border-radius: 14px;
  background: #f1f5f9;
  color: #475569;
  font-size: 0.82rem;
  font-weight: 700;
  cursor: pointer;
}

.btn-secondary:hover {
  background: #e2e8f0;
}

.toast-fade-enter-active,
.toast-fade-leave-active {
  transition: all 0.25s ease;
}
.toast-fade-enter-from,
.toast-fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>

