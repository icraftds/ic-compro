<template>
  <div class="admin-shell min-h-screen bg-[#eef5fc] text-slate-800">
    <!-- Toast Notification -->
    <Transition name="toast-fade">
      <div
        v-if="toast.visible && !modal.open"
        :role="toast.type === 'error' ? 'alert' : 'status'"
        class="fixed top-4 inset-x-4 sm:left-auto sm:right-5 z-[9999] px-5 py-3.5 rounded-2xl shadow-xl border flex items-center gap-3 text-xs sm:text-sm font-semibold backdrop-blur-xl"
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

    <Transition name="admin-status">
      <div v-if="busy && !modal.open && (!loadingData || cmsLoaded)" class="admin-progress" role="status">
        <span class="admin-spinner" aria-hidden="true"></span>
        {{ busy }}
      </div>
    </Transition>

    <div class="admin-workspace" :inert="modal.open" :aria-busy="Boolean(busy)">
    <!-- ═══════════════════════════════════════════════════════════════════
         LEFT SIDEBAR NAVIGATION
         ═══════════════════════════════════════════════════════════════════ -->
    <aside class="admin-sidebar">
      <div>
        <!-- Brand Header -->
        <div class="admin-brand p-5 lg:p-6 border-b border-slate-200/70 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-[#eef5fc] border border-slate-200/80 flex items-center justify-center p-1.5 shadow-xs">
              <img src="/favicon.png" alt="iCraft.DS" class="w-full h-full object-contain" />
            </div>
            <div>
              <div class="text-lg font-bold text-slate-900 leading-none">
                iCraft<span class="text-[#1472FF]">.DS</span>
              </div>
              <div class="text-[10px] font-bold uppercase tracking-widest text-[#1472FF] mt-1">
                Panel CMS
              </div>
            </div>
          </div>

          <button :disabled="Boolean(busy)"
            type="button"
            class="admin-menu-toggle icon-action-btn"
            :aria-expanded="mobileMenuOpen"
            aria-controls="admin-nav"
            aria-label="Menu admin"
            @click="mobileMenuOpen = !mobileMenuOpen"
          >
            <span class="admin-menu-icon" :class="{ 'is-open': mobileMenuOpen }" aria-hidden="true"></span>
          </button>
        </div>

        <!-- Navigation Menu -->
        <nav
          id="admin-nav"
          :inert="Boolean(busy)"
          aria-label="Menu admin"
          class="admin-nav"
          :class="{ 'hidden lg:block': !mobileMenuOpen }"
        >
          <NuxtLink
            v-for="tab in navTabs"
            :key="tab.id"
            :to="adminTabPath(tab.id)"
            class="admin-nav-link"
            :class="{ 'is-current': activeTab === tab.id }"
            :aria-disabled="Boolean(busy)"
            :tabindex="busy ? -1 : undefined"
            :prefetch="false"
            @click="onTabClick"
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
                  ? 'bg-blue-100 text-blue-800'
                  : tab.id === 'messages'
                    ? 'bg-red-500 text-white'
                    : 'bg-slate-200/80 text-slate-700'
              "
            >
              {{ tab.badge }}
            </span>
          </NuxtLink>
        </nav>
      </div>

      <!-- Sidebar Footer: User & Quick Actions -->
      <div :inert="Boolean(busy)" class="admin-sidebar-footer p-4 border-t border-slate-200/70 space-y-2.5" :class="{ 'hidden lg:block': !mobileMenuOpen }">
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
            :inert="Boolean(busy)"
            class="px-3 py-2 rounded-xl bg-white border border-slate-200/90 hover:border-[#1472FF] text-slate-700 hover:text-[#1472FF] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
          >
            <i class="fa-solid fa-up-right-from-square text-[10px]"></i>
            <span>Lihat Web</span>
          </NuxtLink>
          <button :disabled="Boolean(busy)"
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
    <main class="admin-main" :data-working="busy && !modal.open ? 'true' : undefined">
      <!-- Top Action Bar -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-6 border-b border-slate-200/80">
        <div>
          <h1 class="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
            {{ currentTabMeta?.title }}
          </h1>
          <p class="text-xs sm:text-sm text-slate-500 mt-0.5">
            {{ currentTabMeta?.subtitle }}
          </p>
        </div>

        <div class="flex items-center gap-2.5 shrink-0">
          <button :disabled="Boolean(busy)"
            type="button"
            class="px-4 py-2.5 rounded-xl bg-white border border-slate-200/90 hover:border-slate-300 text-slate-700 text-xs font-semibold inline-flex items-center gap-2 shadow-2xs cursor-pointer"
            @click="loadAllCmsData"
          >
            <span v-if="loadingData" class="admin-spinner admin-spinner-small" aria-hidden="true"></span>
            <i v-else class="fa-solid fa-rotate text-xs" aria-hidden="true"></i>
            <span>{{ loadingData ? (cmsLoaded ? 'Memuat ulang…' : 'Memuat data…') : 'Muat Ulang Data' }}</span>
          </button>
        </div>
      </div>

      <!-- ─────────────────────────────────────────────────────────────────
           TAB 1: OVERVIEW DASHBOARD
           ───────────────────────────────────────────────────────────────── -->
      <AdminLoadingSkeleton v-if="!cmsLoaded && !cmsLoadError" :variant="skeletonVariant" label="Memuat data CMS…" />
      <div v-else-if="!cmsLoaded" class="admin-card admin-load-error">
        <p role="alert">Data CMS belum bisa dimuat.</p>
        <button type="button" class="btn-secondary" :disabled="Boolean(busy)" @click="loadAllCmsData">Coba lagi</button>
      </div>
      <div v-else :key="activeTab" class="admin-content" :inert="Boolean(busy)">
      <div v-if="showsAnalytics && analyticsLoaded && analyticsLoadError" class="admin-card admin-load-error mb-4">
        <p role="alert">Analitik gagal dimuat ulang. Angka yang tampil berasal dari pemuatan terakhir.</p>
        <button type="button" class="btn-secondary" :disabled="Boolean(busy)" @click="refreshAnalytics">Coba lagi</button>
      </div>
      <div v-if="activeTab === 'overview'" class="space-y-6">
        <!-- Stats Cards Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <button :disabled="Boolean(busy)"
            v-for="stat in overviewCards"
            :key="stat.label"
            type="button"
            class="admin-card admin-stat p-5"
            @click="selectTab(stat.tab)"
          >
            <div class="flex items-center justify-between mb-3">
              <div class="w-10 h-10 rounded-xl bg-[#1472FF]/10 text-[#1472FF] flex items-center justify-center text-base">
                <i :class="stat.icon"></i>
              </div>
              <span class="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Kelola →</span>
            </div>
            <div class="text-3xl font-bold text-slate-900">{{ stat.count }}</div>
            <div class="text-xs font-semibold text-slate-600 mt-0.5">{{ stat.label }}</div>
            <div class="text-xs text-slate-500 mt-1">{{ stat.sub }}</div>
          </button>
        </div>

        <!-- Quick Analytics Overview Banner -->
        <AdminLoadingSkeleton v-if="!analyticsLoaded && !analyticsLoadError" variant="analytics-summary" label="Memuat ringkasan analitik…" />
        <div v-else-if="!analyticsLoaded" class="admin-card admin-load-error">
          <p role="alert">Ringkasan analitik belum bisa dimuat.</p>
          <button type="button" class="btn-secondary" :disabled="Boolean(busy)" @click="refreshAnalytics">Coba lagi</button>
        </div>
        <div v-else class="admin-card p-6 bg-gradient-to-br from-white via-white to-blue-50/50 border-[#1472FF]/25">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
            <div>
              <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#1472FF]/10 text-[#1472FF] text-[10px] font-bold uppercase tracking-wider mb-1">
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>Realtime User Click &amp; Visit Tracker</span>
              </div>
              <h2 class="text-base sm:text-lg font-bold text-slate-900">Ringkasan Analitik Klik &amp; Kunjungan User</h2>
              <p class="text-xs text-slate-500">Rekap otomatis setiap tap tombol di <code>/portal</code> maupun seluruh halaman website</p>
            </div>
            <button :disabled="Boolean(busy)"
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
              <div class="text-2xl font-bold text-slate-900 mt-1">
                {{ analyticsData.summary?.totalClicks || 0 }}
              </div>
              <div class="text-[11px] text-emerald-600 font-semibold mt-0.5">
                +{{ analyticsData.summary?.todayClicks || 0 }} klik hari ini
              </div>
            </div>
            <div class="p-3.5 rounded-2xl bg-white border border-slate-200/80">
              <div class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Klik dari /portal</div>
              <div class="text-2xl font-bold text-[#1472FF] mt-1">
                {{ analyticsData.summary?.portalClicks || 0 }}
              </div>
              <div class="text-[11px] text-slate-500 mt-0.5">
                {{ analyticsData.summary?.portalPageViews || 0 }} kunjungan halaman /portal
              </div>
            </div>
            <div class="p-3.5 rounded-2xl bg-white border border-slate-200/80">
              <div class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Total Pageviews</div>
              <div class="text-2xl font-bold text-slate-900 mt-1">
                {{ analyticsData.summary?.totalPageViews || 0 }}
              </div>
              <div class="text-[11px] text-sky-600 font-semibold mt-0.5">
                +{{ analyticsData.summary?.todayPageViews || 0 }} kunjungan hari ini
              </div>
            </div>
            <div class="p-3.5 rounded-2xl bg-white border border-slate-200/80">
              <div class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Klik Mobile vs Desktop</div>
              <div class="text-2xl font-bold text-slate-900 mt-1">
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
              <button :disabled="Boolean(busy)"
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
                <button :disabled="Boolean(busy)"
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
      <template v-else-if="activeTab === 'analytics' && !analyticsLoaded">
        <AdminLoadingSkeleton v-if="!analyticsLoadError" variant="analytics" label="Memuat analitik…" />
        <div v-else class="admin-card admin-load-error">
          <p role="alert">Data analitik belum bisa dimuat.</p>
          <button type="button" class="btn-secondary" :disabled="Boolean(busy)" @click="refreshAnalytics">Coba lagi</button>
        </div>
      </template>
      <div v-else-if="activeTab === 'analytics'" class="space-y-6">
        <!-- Top KPI Summary Cards -->
        <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div class="admin-card p-5 border-l-4 border-l-[#1472FF]">
            <div class="flex items-center justify-between mb-2">
              <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Total Klik Link (All-Time)</span>
              <div class="w-9 h-9 rounded-xl bg-[#1472FF]/10 text-[#1472FF] flex items-center justify-center">
                <i class="fa-solid fa-hand-pointer"></i>
              </div>
            </div>
            <div class="text-3xl font-bold text-slate-900">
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
            <div class="text-3xl font-bold text-[#1472FF]">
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
            <div class="text-3xl font-bold text-slate-900">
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
              <span class="text-2xl font-bold text-slate-900">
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
              <button :disabled="Boolean(busy)"
                type="button"
                class="text-[#1472FF] font-bold hover:underline cursor-pointer"
                @click="refreshAnalytics"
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
              <button :disabled="Boolean(busy)"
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
              <button :disabled="Boolean(busy)"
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

          <div class="overflow-x-auto overscroll-x-contain">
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
              <label for="cms-field-1" class="admin-label">Nama Singkat Brand (Footer/HUD)</label>
              <input id="cms-field-1" v-model="settingsForm.brandShort" type="text" class="admin-field" placeholder="iCraft.DS" />
            </div>
            <div>
              <label for="cms-field-2" class="admin-label">Nama Lengkap Unit</label>
              <input id="cms-field-2" v-model="settingsForm.companyName" type="text" class="admin-field" placeholder="iCraft Digital Service" />
            </div>
            <div>
              <label for="cms-field-3" class="admin-label">Nama Resmi PT (Badan Hukum)</label>
              <input id="cms-field-3" v-model="settingsForm.legalName" type="text" class="admin-field" placeholder="PT. NIRMALA KREASI BERSAMA" />
            </div>
            <div>
              <label for="cms-field-4" class="admin-label">Tagline Utama</label>
              <input id="cms-field-4" v-model="settingsForm.tagline" type="text" class="admin-field" placeholder="CRAFTING THE UNSEEN" />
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
              <label for="cms-field-5" class="admin-label">Deskripsi untuk halaman Tentang</label>
              <textarea id="cms-field-5" v-model="settingsForm.heroLead" rows="3" class="admin-field"></textarea>
            </div>

            <div>
              <label for="cms-field-6" class="admin-label">Judul Visi Perusahaan</label>
              <input id="cms-field-6" v-model="settingsForm.visionTitle" type="text" class="admin-field" />
            </div>
            <div>
              <label for="cms-field-7" class="admin-label">Lokasi Singkat (HUD &amp; Footer)</label>
              <input id="cms-field-7" v-model="settingsForm.locationShort" type="text" class="admin-field" placeholder="Bandung, Indonesia" />
            </div>

            <div>
              <label for="cms-field-8" class="admin-label">Paragraf Visi 1</label>
              <textarea id="cms-field-8" v-model="settingsForm.visionP1" rows="3" class="admin-field"></textarea>
            </div>
            <div>
              <label for="cms-field-9" class="admin-label">Paragraf Visi 2</label>
              <textarea id="cms-field-9" v-model="settingsForm.visionP2" rows="3" class="admin-field"></textarea>
            </div>
          </div>

          <div class="grid grid-cols-2 md:grid-cols-6 gap-3 pt-3 border-t border-slate-200/70">
            <div>
              <label for="cms-field-10" class="admin-label">Stat 1 (Angka)</label>
              <input id="cms-field-10" v-model="settingsForm.stat1Value" type="text" class="admin-field" />
            </div>
            <div>
              <label for="cms-field-11" class="admin-label">Stat 1 (Label)</label>
              <input id="cms-field-11" v-model="settingsForm.stat1Label" type="text" class="admin-field" />
            </div>
            <div>
              <label for="cms-field-12" class="admin-label">Stat 2 (Angka)</label>
              <input id="cms-field-12" v-model="settingsForm.stat2Value" type="text" class="admin-field" />
            </div>
            <div>
              <label for="cms-field-13" class="admin-label">Stat 2 (Label)</label>
              <input id="cms-field-13" v-model="settingsForm.stat2Label" type="text" class="admin-field" />
            </div>
            <div>
              <label for="cms-field-14" class="admin-label">Stat 3 (Angka)</label>
              <input id="cms-field-14" v-model="settingsForm.stat3Value" type="text" class="admin-field" />
            </div>
            <div>
              <label for="cms-field-15" class="admin-label">Stat 3 (Label)</label>
              <input id="cms-field-15" v-model="settingsForm.stat3Label" type="text" class="admin-field" />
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
              <label for="cms-field-16" class="admin-label">Email Resmi</label>
              <input id="cms-field-16" v-model="settingsForm.email" type="email" class="admin-field" />
            </div>
            <div>
              <label for="cms-field-17" class="admin-label">Nomor Telepon / WA (Tampilan)</label>
              <input id="cms-field-17" v-model="settingsForm.phoneDisplay" type="text" class="admin-field" placeholder="+62 851-7426-4123" />
            </div>
            <div>
              <label for="cms-field-18" class="admin-label">Nomor WhatsApp (Format 628... untuk Link API)</label>
              <input id="cms-field-18" v-model="settingsForm.whatsappNumber" type="text" class="admin-field" placeholder="6285174264123" />
            </div>
          </div>

          <div class="mb-4">
            <label for="cms-field-19" class="admin-label">Alamat Lengkap Kantor</label>
            <textarea id="cms-field-19" v-model="settingsForm.address" rows="2" class="admin-field"></textarea>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <div>
              <label for="cms-field-20" class="admin-label">URL Instagram</label>
              <input id="cms-field-20" v-model="settingsForm.instagramUrl" type="text" class="admin-field" />
            </div>
            <div>
              <label for="cms-field-21" class="admin-label">URL TikTok</label>
              <input id="cms-field-21" v-model="settingsForm.tiktokUrl" type="text" class="admin-field" placeholder="https://www.tiktok.com/@icraft.digital" />
            </div>
            <div>
              <label for="cms-field-22" class="admin-label">URL LinkedIn</label>
              <input id="cms-field-22" v-model="settingsForm.linkedinUrl" type="text" class="admin-field" />
            </div>
            <div>
              <label for="cms-field-23" class="admin-label">URL GitHub</label>
              <input id="cms-field-23" v-model="settingsForm.githubUrl" type="text" class="admin-field" />
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <label for="cms-field-24" class="admin-label">URL iC-Game Z (Portal Ekosistem)</label>
              <input id="cms-field-24" v-model="settingsForm.gamezUrl" type="text" class="admin-field" placeholder="https://gamez.icraftds.id" />
            </div>
            <div>
              <label for="cms-field-25" class="admin-label">URL iC-Market (Portal Ekosistem)</label>
              <input id="cms-field-25" v-model="settingsForm.marketUrl" type="text" class="admin-field" placeholder="https://market.icraftds.id" />
            </div>
            <div>
              <label for="cms-field-26" class="admin-label">URL iC-Internship (Portal Ekosistem)</label>
              <input id="cms-field-26" v-model="settingsForm.internshipUrl" type="text" class="admin-field" placeholder="https://internship.icraftds.id" />
            </div>
          </div>

          <div>
            <label for="cms-field-27" class="admin-label">Teks Hak Cipta (Copyright Footer)</label>
            <input id="cms-field-27" v-model="settingsForm.copyrightText" type="text" class="admin-field" />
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
              <label for="cms-field-28" class="admin-label">Badge Hero About</label>
              <input id="cms-field-28" v-model="settingsForm.heroBadge" type="text" class="admin-field" placeholder="Crafting the Unseen" />
            </div>
            <div>
              <label for="cms-field-29" class="admin-label">Judul Hero Baris 1</label>
              <input id="cms-field-29" v-model="settingsForm.heroTitleLine1" type="text" class="admin-field" placeholder="Jasa pembuatan website" />
            </div>
            <div>
              <label for="cms-field-30" class="admin-label">Judul Hero Baris 2</label>
              <input id="cms-field-30" v-model="settingsForm.heroTitleLine2" type="text" class="admin-field" placeholder="dan layanan hosting" />
            </div>
            <div class="md:col-span-2">
              <label for="cms-field-31" class="admin-label">Deskripsi Beranda</label>
              <textarea id="cms-field-31" v-model="settingsForm.heroDescription" rows="2" class="admin-field"></textarea>
            </div>
            <div>
              <label for="cms-field-32" class="admin-label">Angka Mitra Aktif (Bento Pill)</label>
              <input id="cms-field-32" v-model="settingsForm.activePartnersStat" type="text" class="admin-field" placeholder="12+ Instansi" />
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-slate-200/70 mb-4">
            <div>
              <label for="cms-field-33" class="admin-label">Kartu Bento 1 (Judul)</label>
              <input id="cms-field-33" v-model="settingsForm.card1Title" type="text" class="admin-field" />
              <label for="cms-field-34" class="admin-label mt-2">Kartu Bento 1 (Deskripsi)</label>
              <textarea id="cms-field-34" v-model="settingsForm.card1Desc" rows="2" class="admin-field"></textarea>
            </div>
            <div>
              <label for="cms-field-35" class="admin-label">Kartu Bento 2 (Judul)</label>
              <input id="cms-field-35" v-model="settingsForm.card2Title" type="text" class="admin-field" />
              <label for="cms-field-36" class="admin-label mt-2">Kartu Bento 2 (Deskripsi)</label>
              <textarea id="cms-field-36" v-model="settingsForm.card2Desc" rows="2" class="admin-field"></textarea>
            </div>
            <div>
              <label for="cms-field-37" class="admin-label">Kartu Bento 3 (Angka Uptime)</label>
              <input id="cms-field-37" v-model="settingsForm.uptimeStat" type="text" class="admin-field" placeholder="99.9%" />
              <label for="cms-field-38" class="admin-label mt-2">Subjudul HUD 3D Kanan Bawah</label>
              <input id="cms-field-38" v-model="settingsForm.hudSubtitle" type="text" class="admin-field" />
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-4 gap-4 pt-4 border-t border-slate-200/70">
            <div>
              <label for="cms-field-39" class="admin-label">HUD Stat Proyek</label>
              <input id="cms-field-39" v-model="settingsForm.projectsStat" type="text" class="admin-field" placeholder="40+" />
            </div>
            <div>
              <label for="cms-field-40" class="admin-label">HUD Stat Klien</label>
              <input id="cms-field-40" v-model="settingsForm.clientsStat" type="text" class="admin-field" placeholder="10+" />
            </div>
            <div>
              <label for="cms-field-41" class="admin-label">Judul Halaman Portofolio</label>
              <input id="cms-field-41" v-model="settingsForm.portfolioTitleLine1" type="text" class="admin-field" placeholder="Portofolio" />
            </div>
            <div>
              <label for="cms-field-42" class="admin-label">Judul Halaman Pricing</label>
              <input id="cms-field-42" v-model="settingsForm.pricingTitleLine1" type="text" class="admin-field" placeholder="Hosting Web" />
            </div>
          </div>
        </div>

        <section class="admin-card p-6">
          <h2 class="text-base font-bold text-slate-900 mb-4">Teks halaman publik</h2>
          <div class="grid gap-4 sm:grid-cols-2">
            <label><span class="admin-label">Deskripsi footer</span><textarea v-model="settingsForm.footerBio" rows="3" class="admin-field"></textarea></label>
            <label><span class="admin-label">Judul ajakan kontak</span><input v-model="settingsForm.ctaTitle" type="text" class="admin-field" /></label>
            <label><span class="admin-label">Deskripsi ajakan kontak</span><textarea v-model="settingsForm.ctaDesc" rows="2" class="admin-field"></textarea></label>
            <label><span class="admin-label">Judul portofolio baris 2</span><input v-model="settingsForm.portfolioTitleLine2" type="text" class="admin-field" /></label>
            <label><span class="admin-label">Deskripsi portofolio</span><textarea v-model="settingsForm.portfolioSubtitle" rows="2" class="admin-field"></textarea></label>
            <label><span class="admin-label">Judul hosting baris 2</span><input v-model="settingsForm.pricingTitleLine2" type="text" class="admin-field" /></label>
            <label><span class="admin-label">Deskripsi halaman hosting</span><textarea v-model="settingsForm.pricingSubtitle" rows="2" class="admin-field"></textarea></label>
            <label><span class="admin-label">URL halaman dukungan</span><input v-model="settingsForm.buyMeACoffeeUrl" type="text" class="admin-field" /></label>
          </div>
        </section>

        <div class="flex justify-end">
          <button
            type="submit"
            :disabled="Boolean(busy)"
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
            <button :disabled="Boolean(busy)"
              type="button"
              class="px-4 py-2.5 rounded-xl bg-[#1472FF] hover:bg-[#0f5ed6] text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer shrink-0"
              @click="openPillarModal()"
            >
              <i class="fa-solid fa-plus"></i>
              <span>Tambah Pilar Baru</span>
            </button>
          </div>

          <p v-if="!pillarsList.length" class="admin-empty">Belum ada pilar.</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4" v-if="pillarsList.length">
            <div
              v-for="(item, idx) in pillarsList"
              :key="item.id"
              :data-pending-item="isPendingItem('pillars', item.id) || undefined"
              class="admin-item"
              :class="item.isActive ? 'bg-white border-slate-200/90' : 'bg-slate-50 border-slate-200'"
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
                      type="button" aria-label="Geser lebih awal"
                      class="icon-action-btn"
                      :disabled="Boolean(busy) || (idx === 0)"
                      title="Geser Naik"
                      @click="moveItem('pillars', idx, -1)"
                    >
                      <span class="admin-chevron points-up" aria-hidden="true"></span>
                    </button>
                    <button
                      type="button" aria-label="Geser lebih akhir"
                      class="icon-action-btn"
                      :disabled="Boolean(busy) || (idx === pillarsList.length - 1)"
                      title="Geser Turun"
                      @click="moveItem('pillars', idx, 1)"
                    >
                      <span class="admin-chevron points-down" aria-hidden="true"></span>
                    </button>
                  </div>
                </div>
                <p class="text-xs text-slate-600 leading-relaxed mb-4">{{ item.desc }}</p>
              </div>

              <div class="admin-card-actions">
                <button :disabled="Boolean(busy)"
                  type="button"
                  class="admin-visibility"
                  :class="{ 'is-active': item.isActive }"
                  :aria-pressed="item.isActive"
                  @click="toggleItemActive('pillars', item)"
                >
                  <i :class="item.isActive ? 'fa-solid fa-eye mr-1' : 'fa-solid fa-eye-slash mr-1'"></i>
                  {{ item.isActive ? 'Aktif' : 'Disembunyikan' }}
                </button>
                <div class="flex items-center gap-2">
                  <button :disabled="Boolean(busy)"
                    type="button"
                    class="admin-row-action"
                    @click="openPillarModal(item)"
                  >
                    Edit
                  </button>
                  <button :disabled="Boolean(busy)"
                    type="button"
                    class="admin-row-action admin-row-danger"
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
            <button :disabled="Boolean(busy)"
              type="button"
              class="px-4 py-2.5 rounded-xl bg-[#1472FF] hover:bg-[#0f5ed6] text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer shrink-0"
              @click="openStrengthModal()"
            >
              <i class="fa-solid fa-plus"></i>
              <span>Tambah Keunggulan</span>
            </button>
          </div>

          <p v-if="!strengthsList.length" class="admin-empty">Belum ada keunggulan.</p>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4" v-if="strengthsList.length">
            <div
              v-for="(item, idx) in strengthsList"
              :key="item.id"
              :data-pending-item="isPendingItem('strengths', item.id) || undefined"
              class="admin-item"
              :class="item.isActive ? 'bg-white border-slate-200/90' : 'bg-slate-50 border-slate-200'"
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

              <div class="admin-card-actions">
                <button :disabled="Boolean(busy)"
                  type="button"
                  class="admin-visibility"
                  :class="{ 'is-active': item.isActive }"
                  :aria-pressed="item.isActive"
                  @click="toggleItemActive('strengths', item)"
                >
                  {{ item.isActive ? 'Aktif' : 'Nonaktif' }}
                </button>
                <div class="flex items-center gap-2">
                  <button :disabled="Boolean(busy)"
                    type="button"
                    class="admin-row-action"
                    @click="openStrengthModal(item)"
                  >
                    Edit
                  </button>
                  <button :disabled="Boolean(busy)"
                    type="button"
                    class="admin-row-action admin-row-danger"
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
            <button :disabled="Boolean(busy)"
              type="button"
              class="px-4 py-2.5 rounded-xl bg-[#1472FF] hover:bg-[#0f5ed6] text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer shrink-0"
              @click="openTeamModal()"
            >
              <i class="fa-solid fa-user-plus"></i>
              <span>Tambah Anggota Tim</span>
            </button>
          </div>

          <p v-if="!teamList.length" class="admin-empty">Belum ada anggota tim.</p>
          <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5" v-if="teamList.length">
            <div
              v-for="(member, idx) in teamList"
              :key="member.id"
              :data-pending-item="isPendingItem('team', member.id) || undefined"
              class="admin-item admin-item-with-preview"
              :class="member.isActive ? 'bg-white border-slate-200/90 shadow-xs' : 'bg-slate-50 border-slate-200'"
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
                      type="button" aria-label="Geser lebih awal"
                      class="w-7 h-7 rounded-lg bg-white/90 hover:bg-white text-slate-700 flex items-center justify-center shadow-xs cursor-pointer disabled:opacity-40"
                      :disabled="Boolean(busy) || (idx === 0)"
                      title="Geser Kiri/Naik"
                      @click="moveItem('team', idx, -1)"
                    >
                      <span class="admin-chevron points-left" aria-hidden="true"></span>
                    </button>
                    <button
                      type="button" aria-label="Geser lebih akhir"
                      class="w-7 h-7 rounded-lg bg-white/90 hover:bg-white text-slate-700 flex items-center justify-center shadow-xs cursor-pointer disabled:opacity-40"
                      :disabled="Boolean(busy) || (idx === teamList.length - 1)"
                      title="Geser Kanan/Turun"
                      @click="moveItem('team', idx, 1)"
                    >
                      <span class="admin-chevron points-right" aria-hidden="true"></span>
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
                <button :disabled="Boolean(busy)"
                  type="button"
                  class="admin-visibility"
                  :class="{ 'is-active': member.isActive }"
                  :aria-pressed="member.isActive"
                  @click="toggleItemActive('team', member)"
                >
                  <i :class="member.isActive ? 'fa-solid fa-eye mr-1' : 'fa-solid fa-eye-slash mr-1'"></i>
                  {{ member.isActive ? 'Tampil' : 'Sembunyi' }}
                </button>
                <div class="flex items-center gap-3">
                  <button :disabled="Boolean(busy)"
                    type="button"
                    class="admin-row-action"
                    @click="openTeamModal(member)"
                  >
                    Edit Detail
                  </button>
                  <button :disabled="Boolean(busy)"
                    type="button"
                    class="admin-row-action admin-row-danger"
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
            <button :disabled="Boolean(busy)"
              type="button"
              class="px-4 py-2.5 rounded-xl bg-[#1472FF] hover:bg-[#0f5ed6] text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer shrink-0"
              @click="openClientModal()"
            >
              <i class="fa-solid fa-plus"></i>
              <span>Tambah Klien Baru</span>
            </button>
          </div>

          <p v-if="!clientsList.length" class="admin-empty">Belum ada klien.</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" v-if="clientsList.length">
            <div
              v-for="(client, idx) in clientsList"
              :key="client.id"
              :data-pending-item="isPendingItem('clients', client.id) || undefined"
              class="p-4 rounded-2xl border flex flex-col justify-between transition-all"
              :class="client.isActive ? 'bg-white border-slate-200/90' : 'bg-slate-50 border-slate-200'"
            >
              <div>
                <div class="h-24 rounded-xl bg-slate-50 border border-slate-200/60 flex items-center justify-center p-4 mb-3 relative">
                  <img :src="client.src" :alt="client.name" class="max-h-14 max-w-[160px] object-contain" />
                  <div class="absolute top-2 right-2 flex items-center gap-1">
                    <button
                      type="button" aria-label="Geser lebih awal"
                      class="icon-action-btn"
                      :disabled="Boolean(busy) || (idx === 0)"
                      @click="moveItem('clients', idx, -1)"
                    >
                      <span class="admin-chevron points-left" aria-hidden="true"></span>
                    </button>
                    <button
                      type="button" aria-label="Geser lebih akhir"
                      class="icon-action-btn"
                      :disabled="Boolean(busy) || (idx === clientsList.length - 1)"
                      @click="moveItem('clients', idx, 1)"
                    >
                      <span class="admin-chevron points-right" aria-hidden="true"></span>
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
                <button :disabled="Boolean(busy)"
                  type="button"
                  class="admin-visibility"
                  :class="{ 'is-active': client.isActive }"
                  :aria-pressed="client.isActive"
                  @click="toggleItemActive('clients', client)"
                >
                  {{ client.isActive ? 'Aktif' : 'Disembunyikan' }}
                </button>
                <div class="flex items-center gap-3">
                  <button :disabled="Boolean(busy)"
                    type="button"
                    class="admin-row-action"
                    @click="openClientModal(client)"
                  >
                    Edit
                  </button>
                  <button :disabled="Boolean(busy)"
                    type="button"
                    class="admin-row-action admin-row-danger"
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
            <button :disabled="Boolean(busy)"
              type="button"
              class="px-4 py-2.5 rounded-xl bg-[#1472FF] hover:bg-[#0f5ed6] text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer shrink-0"
              @click="openTestimonialModal()"
            >
              <i class="fa-solid fa-plus"></i>
              <span>Tambah Testimoni</span>
            </button>
          </div>

          <p v-if="!testimonialsList.length" class="admin-empty">Belum ada testimoni.</p>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4" v-if="testimonialsList.length">
            <div
              v-for="item in testimonialsList"
              :key="item.id"
              :data-pending-item="isPendingItem('testimonials', item.id) || undefined"
              class="p-5 rounded-2xl border flex flex-col justify-between"
              :class="item.isActive ? 'bg-white border-slate-200/90' : 'bg-slate-50 border-slate-200'"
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

              <div class="admin-card-actions">
                <button :disabled="Boolean(busy)"
                  type="button"
                  class="admin-visibility"
                  :class="{ 'is-active': item.isActive }"
                  :aria-pressed="item.isActive"
                  @click="toggleItemActive('testimonials', item)"
                >
                  {{ item.isActive ? 'Aktif' : 'Nonaktif' }}
                </button>
                <div class="flex items-center gap-3">
                  <button :disabled="Boolean(busy)"
                    type="button"
                    class="admin-row-action"
                    @click="openTestimonialModal(item)"
                  >
                    Edit
                  </button>
                  <button :disabled="Boolean(busy)"
                    type="button"
                    class="admin-row-action admin-row-danger"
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
            <button :disabled="Boolean(busy)"
              type="button"
              class="px-4 py-2.5 rounded-xl bg-[#1472FF] hover:bg-[#0f5ed6] text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer shrink-0"
              @click="openProjectModal()"
            >
              <i class="fa-solid fa-plus"></i>
              <span>Tambah Proyek Baru</span>
            </button>
          </div>

          <p v-if="!projectsList.length" class="admin-empty">Belum ada proyek.</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4" v-if="projectsList.length">
            <div
              v-for="(proj, idx) in projectsList"
              :key="proj.id"
              :data-pending-item="isPendingItem('projects', proj.id) || undefined"
              class="admin-item admin-item-with-preview"
              :class="proj.isActive ? 'bg-white border-slate-200/90' : 'bg-slate-50 border-slate-200'"
            >
              <div>
                <!-- Preview Header -->
                <div class="h-40 relative overflow-hidden p-4 flex flex-col justify-between" :style="{ background: proj.previewBg }">
                  <img
                    v-if="proj.image"
                    :src="proj.image"
                    :alt="proj.title"
                    class="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-luminosity"
                    loading="lazy"
                    decoding="async"
                  />
                  <div class="relative z-10 flex items-center justify-between gap-2">
                    <span class="px-2.5 py-1 rounded-full text-[10px] font-bold bg-white/90 text-[#1472FF]">
                      {{ proj.group }}
                    </span>
                    <div class="flex items-center gap-1">
                      <button
                        type="button" aria-label="Geser lebih awal"
                        class="icon-action-btn"
                        :disabled="Boolean(busy) || (idx === 0)"
                        @click="moveItem('projects', idx, -1)"
                      >
                        <span class="admin-chevron points-left" aria-hidden="true"></span>
                      </button>
                      <button
                        type="button" aria-label="Geser lebih akhir"
                        class="icon-action-btn"
                        :disabled="Boolean(busy) || (idx === projectsList.length - 1)"
                        @click="moveItem('projects', idx, 1)"
                      >
                        <span class="admin-chevron points-right" aria-hidden="true"></span>
                      </button>
                    </div>
                  </div>

                  <div class="relative z-10 flex items-center justify-between gap-2">
                    <span class="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-slate-900/75 text-white backdrop-blur-xs">
                      <i :class="proj.icon" class="mr-1 text-[#00d2ff]"></i>
                      {{ proj.metric }}
                    </span>
                    <span class="text-[11px] font-mono text-right text-white/90">{{ proj.category }}</span>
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

              <div class="admin-card-actions admin-card-actions-inset">
                <button :disabled="Boolean(busy)"
                  type="button"
                  class="admin-visibility"
                  :class="{ 'is-active': proj.isActive }"
                  :aria-pressed="proj.isActive"
                  @click="toggleItemActive('projects', proj)"
                >
                  {{ proj.isActive ? 'Aktif' : 'Disembunyikan' }}
                </button>
                <div class="flex items-center gap-3">
                  <button :disabled="Boolean(busy)"
                    type="button"
                    class="admin-row-action"
                    @click="openProjectModal(proj)"
                  >
                    Edit Proyek
                  </button>
                  <button :disabled="Boolean(busy)"
                    type="button"
                    class="admin-row-action admin-row-danger"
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
            <button :disabled="Boolean(busy)"
              type="button"
              class="px-4 py-2.5 rounded-xl bg-[#1472FF] hover:bg-[#0f5ed6] text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer shrink-0"
              @click="openPricingModal()"
            >
              <i class="fa-solid fa-plus"></i>
              <span>Tambah Paket Baru</span>
            </button>
          </div>

          <p v-if="!pricingList.length" class="admin-empty">Belum ada paket.</p>
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-5" v-if="pricingList.length">
            <div
              v-for="(plan, idx) in pricingList"
              :key="plan.id"
              :data-pending-item="isPendingItem('pricing', plan.id) || undefined"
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
                      type="button" aria-label="Geser lebih awal"
                      class="icon-action-btn"
                      :disabled="Boolean(busy) || (idx === 0)"
                      @click="moveItem('pricing', idx, -1)"
                    >
                      <span class="admin-chevron points-left" aria-hidden="true"></span>
                    </button>
                    <button
                      type="button" aria-label="Geser lebih akhir"
                      class="icon-action-btn"
                      :disabled="Boolean(busy) || (idx === pricingList.length - 1)"
                      @click="moveItem('pricing', idx, 1)"
                    >
                      <span class="admin-chevron points-right" aria-hidden="true"></span>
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
                <button :disabled="Boolean(busy)"
                  type="button"
                  class="admin-visibility"
                  :class="{ 'is-active': plan.isActive }"
                  :aria-pressed="plan.isActive"
                  @click="toggleItemActive('pricing', plan)"
                >
                  {{ plan.isActive ? 'Aktif' : 'Disembunyikan' }}
                </button>
                <div class="flex items-center gap-3">
                  <button :disabled="Boolean(busy)"
                    type="button"
                    class="admin-row-action"
                    @click="openPricingModal(plan)"
                  >
                    Edit Paket
                  </button>
                  <button :disabled="Boolean(busy)"
                    type="button"
                    class="admin-row-action admin-row-danger"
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
              <button :disabled="Boolean(busy)"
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
              :data-pending-item="isPendingItem('messages', msg.id) || undefined"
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
                  <button :disabled="Boolean(busy)"
                    v-if="msg.status === 'unread'"
                    type="button"
                    class="px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-semibold cursor-pointer"
                    @click="markMessageStatus(msg, 'read')"
                  >
                    <i class="fa-solid fa-check mr-1"></i>
                    Tandai Sudah Dibaca
                  </button>
                  <button :disabled="Boolean(busy)"
                    v-else
                    type="button"
                    class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold cursor-pointer"
                    @click="markMessageStatus(msg, 'unread')"
                  >
                    Tandai Belum Dibaca
                  </button>
                </div>

                <button :disabled="Boolean(busy)"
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
            <label for="cms-field-43" class="admin-label">Nama Lengkap Admin</label>
            <input id="cms-field-43" v-model="accountForm.name" type="text" required class="admin-field" />
          </div>

          <div>
            <label for="cms-field-44" class="admin-label">Email Login Admin</label>
            <input id="cms-field-44" v-model="accountForm.email" type="email" required class="admin-field" />
          </div>

          <div class="pt-4 border-t border-slate-200/80">
            <h3 class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
              Ubah Password (Opsional — Kosongkan jika tidak ingin mengubah)
            </h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label for="cms-field-45" class="admin-label">Password Saat Ini</label>
                <input id="cms-field-45"
                  v-model="accountForm.currentPassword"
                  type="password"
                  placeholder="••••••••"
                  class="admin-field"
                />
              </div>
              <div>
                <label for="cms-field-46" class="admin-label">Password Baru</label>
                <input id="cms-field-46"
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
              :disabled="Boolean(busy)"
              class="px-5 py-2.5 rounded-xl bg-[#1472FF] hover:bg-[#0f5ed6] text-white text-xs font-bold cursor-pointer"
            >
              {{ savingAccount ? 'Menyimpan...' : 'Simpan Perubahan Akun' }}
            </button>
          </div>
        </form>
      </div>
      </div>
    </main>
    </div>

    <!-- ═══════════════════════════════════════════════════════════════════
         UNIVERSAL MODAL EDITOR FOR ALL COLLECTIONS
         ═══════════════════════════════════════════════════════════════════ -->
    <dialog
      v-if="modal.open"
      ref="editorDialog"
      class="admin-dialog"
      :data-working="busy ? 'true' : undefined"
      aria-labelledby="editor-title"
      @cancel.prevent="closeModal()"
      @click.self="closeModal()"
    >
      <div class="admin-dialog-panel">
        <div class="admin-dialog-header">
          <div class="admin-dialog-title">
            <h3 id="editor-title" class="text-lg font-bold text-slate-900">{{ modal.title }}</h3>
            <span v-if="busy" class="admin-dialog-status" role="status">
              <span class="admin-spinner admin-spinner-small" aria-hidden="true"></span> {{ busy }}
            </span>
          </div>
          <button :disabled="Boolean(busy)"
            type="button"
            class="icon-action-btn"
            aria-label="Tutup editor"
            @click="closeModal()"
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>

        <p v-if="modalError" class="admin-dialog-error" role="alert">{{ modalError }}</p>
        <fieldset :disabled="Boolean(busy)" :aria-busy="Boolean(busy)">
        <!-- 1. PILLAR FORM -->
        <form v-if="modal.type === 'pillars'" class="space-y-4" @submit.prevent="submitModal">
          <div class="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div>
              <label for="cms-field-47" class="admin-label">Huruf Pilar</label>
              <input id="cms-field-47" v-model="modal.form.letter" type="text" maxlength="2" required class="admin-field font-mono font-bold text-center" placeholder="I" />
            </div>
            <div class="sm:col-span-3">
              <label for="cms-field-48" class="admin-label">Nama Pilar</label>
              <input id="cms-field-48" v-model="modal.form.title" type="text" required class="admin-field" placeholder="Innovative" />
            </div>
          </div>
          <div>
            <label for="cms-field-49" class="admin-label">Deskripsi Komitmen Pilar</label>
            <textarea id="cms-field-49" v-model="modal.form.desc" rows="3" required class="admin-field"></textarea>
          </div>
          <div class="flex justify-end gap-2 pt-3">
            <button :disabled="Boolean(busy)" type="button" class="btn-secondary" @click="closeModal()">Batal</button>
            <button :disabled="Boolean(busy)" type="submit" class="btn-primary">{{ savingItem ? 'Menyimpan…' : 'Simpan Pilar' }}</button>
          </div>
        </form>

        <!-- 2. STRENGTH FORM -->
        <form v-else-if="modal.type === 'strengths'" class="space-y-4" @submit.prevent="submitModal">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label for="cms-field-50" class="admin-label">Judul Keunggulan</label>
              <input id="cms-field-50" v-model="modal.form.title" type="text" required class="admin-field" placeholder="Ultra-Low Latency" />
            </div>
            <div>
              <label for="cms-field-51" class="admin-label">Tag Kategori</label>
              <input id="cms-field-51" v-model="modal.form.tag" type="text" required class="admin-field" placeholder="Performance" />
            </div>
          </div>
          <div>
            <label for="cms-field-52" class="admin-label">Class Icon FontAwesome</label>
            <input id="cms-field-52" v-model="modal.form.icon" type="text" required class="admin-field font-mono" placeholder="fa-solid fa-bolt" />
          </div>
          <div>
            <label for="cms-field-53" class="admin-label">Deskripsi Keunggulan</label>
            <textarea id="cms-field-53" v-model="modal.form.desc" rows="3" required class="admin-field"></textarea>
          </div>
          <div class="flex justify-end gap-2 pt-3">
            <button :disabled="Boolean(busy)" type="button" class="btn-secondary" @click="closeModal()">Batal</button>
            <button :disabled="Boolean(busy)" type="submit" class="btn-primary">{{ savingItem ? 'Menyimpan…' : 'Simpan Keunggulan' }}</button>
          </div>
        </form>

        <!-- 3. TEAM MEMBER FORM (WITH ID CARD TOGGLE & DIRECT IMAGE UPLOAD) -->
        <form v-else-if="modal.type === 'team'" class="space-y-4" @submit.prevent="submitModal">
          <div class="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div>
              <label for="cms-field-54" class="admin-label">Inisial (2 Huruf)</label>
              <input id="cms-field-54" v-model="modal.form.initial" type="text" maxlength="3" required class="admin-field text-center font-bold" placeholder="MI" />
            </div>
            <div class="sm:col-span-2">
              <label for="cms-field-55" class="admin-label">Nama Lengkap</label>
              <input id="cms-field-55" v-model="modal.form.name" type="text" required class="admin-field" placeholder="Muhammad Irsyaad Fatahilah" />
            </div>
            <div>
              <label for="cms-field-56" class="admin-label">Nama Pendek (Tab)</label>
              <input id="cms-field-56" v-model="modal.form.shortName" type="text" required class="admin-field" placeholder="M. Irsyaad" />
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div class="sm:col-span-2">
              <label for="cms-field-57" class="admin-label">Jabatan Lengkap (Tampil Saat Kartu Terbuka)</label>
              <input id="cms-field-57" v-model="modal.form.role" type="text" required class="admin-field" placeholder="Chief Executive Officer (CEO)" />
            </div>
            <div>
              <label for="cms-field-58" class="admin-label">Jabatan Singkat</label>
              <input id="cms-field-58" v-model="modal.form.shortRole" type="text" required class="admin-field" placeholder="CEO / Tim iCraft" />
            </div>
          </div>

          <!-- Photo / 3D ID Card Upload Box -->
          <div :data-pending-item="uploadingFile || undefined" class="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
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
            <label for="cms-field-59" class="admin-label">Biografi / Deskripsi Peran</label>
            <textarea id="cms-field-59" v-model="modal.form.bio" rows="3" required class="admin-field"></textarea>
          </div>

          <div>
            <label for="cms-field-60" class="admin-label">Keahlian / Spesialisasi (Pisahkan dengan koma)</label>
            <input id="cms-field-60"
              v-model="modal.form.skillsText"
              type="text"
              class="admin-field"
              placeholder="Executive Leadership, Product Vision, Strategic Partnership"
            />
          </div>

          <div class="flex justify-end gap-2 pt-3">
            <button :disabled="Boolean(busy)" type="button" class="btn-secondary" @click="closeModal()">Batal</button>
            <button :disabled="Boolean(busy)" type="submit" class="btn-primary">{{ savingItem ? 'Menyimpan…' : 'Simpan Anggota Tim' }}</button>
          </div>
        </form>

        <!-- 4. CLIENT FORM (WITH DIRECT LOGO UPLOAD) -->
        <form v-else-if="modal.type === 'clients'" class="space-y-4" @submit.prevent="submitModal">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label for="cms-field-61" class="admin-label">Nama Resmi Perusahaan Klien</label>
              <input id="cms-field-61" v-model="modal.form.name" type="text" required class="admin-field" placeholder="PT. Kereta Api Indonesia (Persero)" />
            </div>
            <div>
              <label for="cms-field-62" class="admin-label">Nama Saat Hover (Tooltip)</label>
              <input id="cms-field-62" v-model="modal.form.shortName" type="text" required class="admin-field" placeholder="PT. Kereta Api Indonesia" />
            </div>
          </div>

          <div :data-pending-item="uploadingFile || undefined" class="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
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
            <label for="cms-field-63" class="admin-label">Domain Website Klien (Tanpa https:// — Kosongkan jika tidak ada)</label>
            <input id="cms-field-63" v-model="modal.form.url" type="text" class="admin-field" placeholder="kai.id" />
          </div>

          <div class="flex justify-end gap-2 pt-3">
            <button :disabled="Boolean(busy)" type="button" class="btn-secondary" @click="closeModal()">Batal</button>
            <button :disabled="Boolean(busy)" type="submit" class="btn-primary">{{ savingItem ? 'Menyimpan…' : 'Simpan Klien' }}</button>
          </div>
        </form>

        <!-- 5. TESTIMONIAL FORM -->
        <form v-else-if="modal.type === 'testimonials'" class="space-y-4" @submit.prevent="submitModal">
          <div class="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div>
              <label for="cms-field-64" class="admin-label">Inisial</label>
              <input id="cms-field-64" v-model="modal.form.initial" type="text" maxlength="2" required class="admin-field text-center font-bold" placeholder="S" />
            </div>
            <div class="sm:col-span-3">
              <label for="cms-field-65" class="admin-label">Nama Pemberi Testimoni</label>
              <input id="cms-field-65" v-model="modal.form.author" type="text" required class="admin-field" placeholder="Sarah Jenkins" />
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
            <div class="sm:col-span-2">
              <label for="cms-field-66" class="admin-label">Jabatan &amp; Perusahaan</label>
              <input id="cms-field-66" v-model="modal.form.role" type="text" required class="admin-field" placeholder="CTO, CloudTech Solutions" />
            </div>
            <label class="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
              <input v-model="modal.form.large" type="checkbox" class="w-4 h-4 accent-[#1472FF]" />
              <span class="text-xs font-bold text-slate-800">Kartu Utama Lebar</span>
            </label>
          </div>
          <div>
            <label for="cms-field-67" class="admin-label">Isi Testimoni / Review</label>
            <textarea id="cms-field-67" v-model="modal.form.review" rows="4" required class="admin-field"></textarea>
          </div>
          <div class="flex justify-end gap-2 pt-3">
            <button :disabled="Boolean(busy)" type="button" class="btn-secondary" @click="closeModal()">Batal</button>
            <button :disabled="Boolean(busy)" type="submit" class="btn-primary">{{ savingItem ? 'Menyimpan…' : 'Simpan Testimoni' }}</button>
          </div>
        </form>

        <!-- 6. PROJECT PORTFOLIO FORM -->
        <form v-else-if="modal.type === 'projects'" class="space-y-4" @submit.prevent="submitModal">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label for="cms-field-68" class="admin-label">Judul Proyek</label>
              <input id="cms-field-68" v-model="modal.form.title" type="text" required class="admin-field" placeholder="SIMAK — Monitoring Akademik" />
            </div>
            <div>
              <label for="cms-field-69" class="admin-label">Grup Filter Tab</label>
              <input id="cms-field-69"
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
              <label for="cms-field-70" class="admin-label">Sub-Kategori Badge</label>
              <input id="cms-field-70" v-model="modal.form.category" type="text" required class="admin-field" placeholder="EdTech / Sistem Informasi" />
            </div>
            <div>
              <label for="cms-field-71" class="admin-label">Highlight Metrik</label>
              <input id="cms-field-71" v-model="modal.form.metric" type="text" required class="admin-field" placeholder="Multi-Role Monitoring" />
            </div>
            <div>
              <label for="cms-field-72" class="admin-label">Icon FontAwesome</label>
              <input id="cms-field-72" v-model="modal.form.icon" type="text" required class="admin-field font-mono" placeholder="fa-solid fa-chart-line" />
            </div>
          </div>

          <!-- Project Screenshot Upload -->
          <div :data-pending-item="uploadingFile || undefined" class="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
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

          <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <label class="admin-label mb-0">Galeri Foto Tambahan (Multi-Foto, Opsional)</label>
              <label class="px-3 py-1.5 rounded-xl bg-slate-800 text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer">
                <i :class="uploadingFile ? 'fa-solid fa-circle-notch fa-spin' : 'fa-solid fa-images'"></i>
                <span>{{ uploadingFile ? 'Mengunggah...' : 'Upload Foto Galeri' }}</span>
                <input type="file" accept="image/*" multiple class="hidden" @change="handleGalleryUpload($event)" />
              </label>
            </div>
            <div v-if="modal.form.gallery?.length" class="grid grid-cols-3 sm:grid-cols-4 gap-2">
              <div
                v-for="(gUrl, gIdx) in modal.form.gallery"
                :key="`${gIdx}-${gUrl}`"
                class="relative rounded-xl overflow-hidden border border-slate-200 bg-white aspect-[16/10]"
              >
                <img :src="gUrl" :alt="`Galeri ${gIdx + 1}`" class="w-full h-full object-cover" />
                <button
                  type="button"
                  class="absolute top-1 right-1 w-5 h-5 rounded-full bg-red-500 text-white text-[10px] flex items-center justify-center shadow cursor-pointer"
                  title="Hapus foto galeri"
                  @click="removeGalleryPhoto(gIdx)"
                >
                  <i class="fa-solid fa-xmark"></i>
                </button>
              </div>
            </div>
            <div class="flex gap-2">
              <input
                v-model="newGalleryUrl"
                type="text"
                class="admin-field text-xs"
                placeholder="Atau tempel URL foto (/images/projects/...)"
                @keydown.enter.prevent="addGalleryUrl"
              />
              <button type="button" class="btn-secondary shrink-0 text-xs px-3" @click="addGalleryUrl">
                + Tambah
              </button>
            </div>
          </div>

          <div>
            <label for="cms-field-73" class="admin-label">Deskripsi Proyek</label>
            <textarea id="cms-field-73" v-model="modal.form.desc" rows="3" required class="admin-field"></textarea>
          </div>

          <div>
            <label for="cms-field-74" class="admin-label">Tech Stack (Pilih preset atau ketik pisahkan koma)</label>
            <div class="flex flex-wrap gap-1.5 mb-2.5">
              <button
                v-for="preset in TECH_STACK_PRESETS"
                :key="preset"
                type="button"
                class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold border transition cursor-pointer"
                :class="hasStackToken(preset) ? 'bg-[#1472FF] text-white border-[#1472FF]' : 'bg-white text-slate-700 border-slate-200 hover:border-[#1472FF]'"
                @click="toggleStackToken(preset)"
              >
                <i :class="getTechLogo(preset).icon" :style="!hasStackToken(preset) ? { color: getTechLogo(preset).color } : undefined" class="text-[11px]"></i>
                <span>{{ preset }}</span>
              </button>
            </div>
            <input id="cms-field-74" v-model="modal.form.stackText" type="text" required class="admin-field" placeholder="Laravel, Vue.js, MySQL, Tailwind CSS" />
          </div>

          <div>
            <label for="cms-field-75" class="admin-label">URL Demo / Tautan Diskusi Proyek (Opsional — Default ke WhatsApp)</label>
            <input id="cms-field-75" v-model="modal.form.demoUrl" type="text" class="admin-field" placeholder="https://wa.me/6285174264123" />
          </div>

          <!-- Detail Case Study (Opsional) -->
          <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div class="text-xs font-bold uppercase tracking-wider text-slate-600">Detail Case Study (Opsional)</div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label class="admin-label">Nama Klien</label>
                <input v-model="modal.form.detailClient" type="text" class="admin-field text-xs" placeholder="PT. Satu Visi Kreasi Indonesia" />
              </div>
              <div>
                <label class="admin-label">Tahun</label>
                <input v-model="modal.form.detailYear" type="text" class="admin-field text-xs" placeholder="2025" />
              </div>
              <div>
                <label class="admin-label">Durasi</label>
                <input v-model="modal.form.detailDuration" type="text" class="admin-field text-xs" placeholder="4 Minggu" />
              </div>
            </div>
            <div>
              <label class="admin-label">Lingkup Kerja / Peran Tim</label>
              <input v-model="modal.form.detailRole" type="text" class="admin-field text-xs" placeholder="UI/UX Design, Fullstack Web, Deployment" />
            </div>
            <div>
              <label class="admin-label">Tantangan &amp; Latar Belakang</label>
              <textarea v-model="modal.form.detailChallenge" rows="2" class="admin-field text-xs" placeholder="Masalah utama yang dihadapi klien..."></textarea>
            </div>
            <div>
              <label class="admin-label">Solusi &amp; Arsitektur</label>
              <textarea v-model="modal.form.detailSolution" rows="2" class="admin-field text-xs" placeholder="Pendekatan dan solusi yang dirancang iCraft..."></textarea>
            </div>
            <div>
              <label class="admin-label">Fitur Utama (1 fitur per baris)</label>
              <textarea v-model="modal.form.detailFeaturesText" rows="3" class="admin-field text-xs" placeholder="Dashboard pemetaan real-time&#10;Manajemen kuota otomatis"></textarea>
            </div>
            <div>
              <label class="admin-label">Hasil &amp; Dampak (Format: Nilai | Keterangan, 1 per baris)</label>
              <textarea v-model="modal.form.detailResultsText" rows="2" class="admin-field text-xs" placeholder="99/100 | Skor Performa Lighthouse&#10;< 0.8s | Waktu Muat Halaman"></textarea>
            </div>
          </div>

          <div class="flex justify-end gap-2 pt-3">
            <button :disabled="Boolean(busy)" type="button" class="btn-secondary" @click="closeModal()">Batal</button>
            <button :disabled="Boolean(busy)" type="submit" class="btn-primary">{{ savingItem ? 'Menyimpan…' : 'Simpan Proyek' }}</button>
          </div>
        </form>

        <!-- 7. PRICING PLAN FORM (WITH DYNAMIC FEATURE CHECKLIST EDITOR) -->
        <form v-else-if="modal.type === 'pricing'" class="space-y-4" @submit.prevent="submitModal">
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div class="sm:col-span-2">
              <label for="cms-field-76" class="admin-label">Nama Paket Hosting</label>
              <input id="cms-field-76" v-model="modal.form.title" type="text" required class="admin-field" placeholder="Terima Beres (Skripsi)" />
            </div>
            <div>
              <label for="cms-field-77" class="admin-label">Harga (Teks Singkat)</label>
              <input id="cms-field-77" v-model="modal.form.price" type="text" required class="admin-field font-bold" placeholder="200rb" />
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
            <div class="sm:col-span-2">
              <label for="cms-field-78" class="admin-label">Label Badge Atas</label>
              <input id="cms-field-78" v-model="modal.form.badge" type="text" required class="admin-field" placeholder="Full Managed • Sidang Ready" />
            </div>
            <label class="flex items-center gap-2.5 p-3 rounded-xl bg-blue-50 border border-[#1472FF]/30 cursor-pointer">
              <input v-model="modal.form.popular" type="checkbox" class="w-4 h-4 accent-[#1472FF]" />
              <span class="text-xs font-bold text-[#1472FF]">Paket Paling Laris</span>
            </label>
          </div>

          <div>
            <label for="cms-field-79" class="admin-label">Deskripsi Singkat Paket</label>
            <textarea id="cms-field-79" v-model="modal.form.description" rows="2" required class="admin-field"></textarea>
          </div>

          <!-- Dynamic Features Checklist -->
          <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5">
            <div class="flex items-center justify-between mb-1">
              <label class="admin-label mb-0">Daftar Fitur Paket (Checklist)</label>
              <button :disabled="Boolean(busy)"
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
              <button :disabled="Boolean(busy)"
                type="button"
                class="w-9 h-9 rounded-xl bg-red-50 text-red-500 hover:bg-red-100 flex items-center justify-center shrink-0 cursor-pointer"
                @click="modal.form.features.splice(fIdx, 1)"
              >
                <i class="fa-solid fa-xmark text-xs"></i>
              </button>
            </div>
          </div>

          <div>
            <label for="cms-field-80" class="admin-label">Catatan Tambahan (Opsional)</label>
            <input id="cms-field-80" v-model="modal.form.note" type="text" class="admin-field" placeholder="*Domain selain .my.id akan dikenakan biaya tambahan..." />
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label for="cms-field-81" class="admin-label">Teks Tombol CTA</label>
              <input id="cms-field-81" v-model="modal.form.ctaText" type="text" required class="admin-field" placeholder="Pesan Sekarang (PC)" />
            </div>
            <div>
              <label for="cms-field-82" class="admin-label">Link Tombol CTA (WhatsApp / URL)</label>
              <input id="cms-field-82" v-model="modal.form.ctaLink" type="text" required class="admin-field" />
            </div>
          </div>

          <div class="flex justify-end gap-2 pt-3">
            <button :disabled="Boolean(busy)" type="button" class="btn-secondary" @click="closeModal()">Batal</button>
            <button :disabled="Boolean(busy)" type="submit" class="btn-primary">{{ savingItem ? 'Menyimpan…' : 'Simpan Paket Hosting' }}</button>
          </div>
        </form>
        </fieldset>
      </div>
    </dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, shallowRef, reactive, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { adminTabs, adminTabPath, type AdminTab as TabId, type AdminSessionUser } from '#shared/admin-routing'
import type { PublicCmsPayload } from '../../composables/useCms'
import { TECH_STACK_PRESETS, getTechLogo } from '~/utils/techStackLogo'

definePageMeta({
  layout: false,
  middleware: 'admin-auth',
  path: '/internal/:section?',
  key: false,
  validate: route => !route.params.section || (
    typeof route.params.section === 'string' && adminTabs.includes(route.params.section as TabId)
  )
})

usePageSeo({
  title: 'Control Center — iCraft.DS Internal',
  description: 'Panel internal iCraft.DS.',
  noindex: true
})

const route = useRoute()
const activeTab = computed<TabId>(() => (route.params.section as TabId) || 'overview')
const skeletonVariant = computed(() => {
  const tab = activeTab.value
  if (tab === 'overview' || tab === 'analytics' || tab === 'messages') return tab
  return tab === 'settings' || tab === 'account' ? 'form' : 'cards'
})
const mobileMenuOpen = ref(false)
const cmsLoaded = ref(false)
const cmsLoadError = ref(false)
const analyticsLoaded = ref(false)
const analyticsLoadError = ref(false)
let analyticsRequest: Promise<void> | undefined
const modalError = ref('')
const busy = ref('')
const loadingData = computed(() => busy.value === 'Memuat data CMS…')
const savingSettings = computed(() => busy.value === 'Menyimpan pengaturan…')
const savingAccount = computed(() => busy.value === 'Menyimpan akun…')
const uploadingFile = computed(() => busy.value === 'Mengunggah gambar…')
const savingItem = computed(() => busy.value === 'Menyimpan item…')
const editorDialog = ref<HTMLDialogElement | null>(null)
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

const adminUser = useState<AdminSessionUser | null>('admin-user', () => null)

const settingsForm = reactive<Record<string, any>>({})
let savedSettings: Record<string, any> = {}

const pillarsList = shallowRef<any[]>([])
const strengthsList = shallowRef<any[]>([])
const teamList = shallowRef<any[]>([])
const clientsList = shallowRef<any[]>([])
const testimonialsList = shallowRef<any[]>([])
const projectsList = shallowRef<any[]>([])
const pricingList = shallowRef<any[]>([])
const messagesList = shallowRef<any[]>([])

const collections = {
  pillars: pillarsList,
  strengths: strengthsList,
  team: teamList,
  clients: clientsList,
  testimonials: testimonialsList,
  projects: projectsList,
  pricing: pricingList,
  messages: messagesList
}
type CollectionId = keyof typeof collections

interface PendingItem {
  collection: CollectionId
  id: string
}

const pendingItem = shallowRef<PendingItem>()
function isPendingItem(collection: CollectionId, id: string) {
  return pendingItem.value?.collection === collection && pendingItem.value.id === id
}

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
    label: 'Ringkasan',
    icon: 'fa-solid fa-gauge-high',
    title: 'Ringkasan CMS',
    subtitle: 'Lihat konten, kunjungan, dan pesan masuk.'
  },
  {
    id: 'analytics' as TabId,
    label: 'Analitik',
    icon: 'fa-solid fa-chart-line',
    badge: analyticsData.summary?.totalClicks || 0,
    title: 'Analitik situs',
    subtitle: 'Pantau jumlah tap per tombol dari halaman /portal maupun seluruh halaman website secara real-time.'
  },
  {
    id: 'settings' as TabId,
    label: 'Pengaturan situs',
    icon: 'fa-solid fa-sliders',
    title: 'Pengaturan situs',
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
    label: 'Tim',
    icon: 'fa-solid fa-id-badge',
    badge: teamList.value.length,
    title: 'Anggota tim',
    subtitle: 'Unggah 3D ID Card baru, atur urutan anggota tim, jabatan, bio, dan keahlian.'
  },
  {
    id: 'clients' as TabId,
    label: 'Klien & Testimoni',
    icon: 'fa-solid fa-handshake',
    badge: clientsList.value.length,
    title: 'Klien & testimoni',
    subtitle: 'Kelola logo berjalan tanpa bingkai (hover nama klien) beserta kartu testimoni.'
  },
  {
    id: 'projects' as TabId,
    label: 'Portofolio Proyek',
    icon: 'fa-solid fa-layer-group',
    badge: projectsList.value.length,
    title: 'Portofolio',
    subtitle: 'Tambah dan perbarui studi kasus proyek, screenshot, dan filter kategori.'
  },
  {
    id: 'pricing' as TabId,
    label: 'Paket hosting',
    icon: 'fa-solid fa-server',
    badge: pricingList.value.length,
    title: 'Paket hosting',
    subtitle: 'Sesuaikan harga paket, fitur checklist centang/silang, dan tautan WhatsApp.'
  },
  {
    id: 'messages' as TabId,
    label: 'Pesan masuk',
    icon: 'fa-solid fa-envelope-open-text',
    badge: unreadMessagesCount.value,
    title: 'Pesan masuk',
    subtitle: 'Pesan dan pertanyaan proyek yang dikirimkan pengunjung dari website.'
  },
  {
    id: 'account' as TabId,
    label: 'Akun Admin',
    icon: 'fa-solid fa-user-shield',
    title: 'Akun administrator',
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

function onTabClick(event: MouseEvent) {
  if (busy.value) {
    event.preventDefault()
    return
  }
  mobileMenuOpen.value = false
}

function selectTab(tab: TabId) {
  if (busy.value) return
  mobileMenuOpen.value = false
  return navigateTo(adminTabPath(tab))
}

async function runAction(label: string, fallback: string, action: () => Promise<void>, item?: PendingItem) {
  if (busy.value) return
  busy.value = label
  pendingItem.value = item
  modalError.value = ''
  if (toast.type === 'error') toast.visible = false

  try {
    await action()
  } catch (error: any) {
    if (error?.statusCode === 401) {
      adminUser.value = null
      await navigateTo({ path: '/internal/login', query: { lanjut: route.path } })
      return
    }
    const message = error?.data?.statusMessage || fallback
    if (modal.open) modalError.value = message
    else showToast(message, 'error')
  } finally {
    pendingItem.value = undefined
    busy.value = ''
  }
}

function loadAnalyticsData() {
  if (analyticsRequest) return analyticsRequest
  analyticsLoadError.value = false
  analyticsRequest = $fetch<any>('/api/analytics').then(res => {
    analyticsData.summary = res.summary || analyticsData.summary
    analyticsData.linkStats = res.linkStats || []
    analyticsData.pageStats = res.pageStats || []
    analyticsData.dailyTrend = res.dailyTrend || []
    analyticsData.recentEvents = res.recentEvents || []
    analyticsLoaded.value = true
  }).catch(error => {
    analyticsLoadError.value = true
    throw error
  }).finally(() => {
    analyticsRequest = undefined
  })
  return analyticsRequest
}

function refreshAnalytics() {
  return runAction('Memuat analitik…', 'Gagal memuat analitik.', loadAnalyticsData)
}

function resetAnalytics() {
  if (busy.value || !confirm('Reset seluruh data klik dan kunjungan?')) return
  return runAction('Mereset analitik…', 'Gagal mereset data analitik.', async () => {
    await analyticsRequest?.catch(() => {})
    await $fetch('/api/analytics/reset', { method: 'DELETE' })
    await loadAnalyticsData()
    showToast('Data analitik berhasil direset.')
  })
}

const showsAnalytics = computed(() => activeTab.value === 'overview' || activeTab.value === 'analytics')

function loadAllCmsData() {
  return runAction('Memuat data CMS…', 'Gagal memuat data CMS.', async () => {
    cmsLoadError.value = false
    if (showsAnalytics.value) void loadAnalyticsData().catch(() => {})
    const snapshot = await $fetch<PublicCmsPayload>('/api/cms', { query: { all: 1 } }).catch(error => {
      cmsLoadError.value = true
      throw error
    })
    savedSettings = { ...snapshot.settings }
    Object.assign(settingsForm, savedSettings)
    for (const key of Object.keys(collections) as CollectionId[]) {
      collections[key].value = snapshot[key] || []
    }
    cmsLoaded.value = true
  })
}

onMounted(() => {
  accountForm.name = adminUser.value?.name || ''
  accountForm.email = adminUser.value?.email || ''
  loadAllCmsData()
})

watch(activeTab, () => {
  mobileMenuOpen.value = false
  if (modal.open && !busy.value) closeModal()
  if (showsAnalytics.value && !analyticsLoaded.value) void loadAnalyticsData().catch(() => {})
})

onBeforeUnmount(() => {
  if (toastTimer) clearTimeout(toastTimer)
})

function saveSettings() {
  const patch = Object.fromEntries(Object.entries(settingsForm).filter(([key, value]) => !Object.is(value, savedSettings[key])))
  if (!Object.keys(patch).length) {
    showToast('Belum ada pengaturan yang diubah.')
    return
  }
  return runAction('Menyimpan pengaturan…', 'Gagal menyimpan pengaturan.', async () => {
    const { settings } = await $fetch<Pick<PublicCmsPayload, 'settings'>>('/api/cms/settings', {
      method: 'PUT',
      body: patch
    })
    savedSettings = { ...settings }
    Object.assign(settingsForm, savedSettings)
    clearNuxtData('icraft-cms-public')
    showToast('Pengaturan berhasil disimpan.')
  })
}

function saveAccount() {
  return runAction('Menyimpan akun…', 'Gagal memperbarui akun.', async () => {
    const { user } = await $fetch<{ user: AdminSessionUser }>('/api/auth/account', {
      method: 'PUT',
      body: {
        name: accountForm.name,
        email: accountForm.email,
        currentPassword: accountForm.currentPassword || undefined,
        newPassword: accountForm.newPassword || undefined
      }
    })
    adminUser.value = user
    Object.assign(accountForm, { name: user.name, email: user.email, currentPassword: '', newPassword: '' })
    showToast('Akun berhasil diperbarui.')
  })
}

function handleLogout() {
  return runAction('Keluar dari CMS…', 'Gagal keluar dari CMS.', async () => {
    await $fetch('/api/auth/logout', { method: 'POST' })
    adminUser.value = null
    await navigateTo('/internal/login')
  })
}

function replaceItem(collection: CollectionId, updated: Record<string, any>) {
  const list = collections[collection]
  list.value = list.value.map(item => item.id === updated.id ? updated : item)
  if (collection !== 'messages') clearNuxtData('icraft-cms-public')
}

function toggleItemActive(collection: CollectionId, item: any) {
  return runAction('Mengubah visibilitas…', 'Gagal mengubah status item.', async () => {
    const res = await $fetch<{ item: Record<string, any> }>(`/api/cms/${collection}/${item.id}`, {
      method: 'PUT',
      body: { isActive: !item.isActive }
    })
    replaceItem(collection, res.item)
    showToast(res.item.isActive ? 'Item ditampilkan.' : 'Item disembunyikan.')
  }, { collection, id: item.id })
}

function moveItem(collection: Exclude<CollectionId, 'messages'>, index: number, direction: -1 | 1) {
  const list = collections[collection]
  const target = index + direction
  if (target < 0 || target >= list.value.length) return

  return runAction('Menyimpan urutan…', 'Gagal mengubah urutan.', async () => {
    const ids = list.value.map(item => item.id)
    const [id] = ids.splice(index, 1)
    ids.splice(target, 0, id)
    const res = await $fetch<{ items: any[] }>(`/api/cms/${collection}/reorder`, {
      method: 'PUT',
      body: { ids }
    })
    list.value = res.items
    clearNuxtData('icraft-cms-public')
    showToast('Urutan berhasil diperbarui.')
  }, { collection, id: list.value[index].id })
}

function deleteCollectionItem(collection: CollectionId, id: string, label: string) {
  if (busy.value || !confirm(`Hapus "${label}"?`)) return
  return runAction('Menghapus item…', 'Gagal menghapus item.', async () => {
    const endpoint: string = `/api/cms/${collection}/${encodeURIComponent(id)}`
    await $fetch(endpoint, { method: 'DELETE' })
    const list = collections[collection]
    list.value = list.value.filter(item => item.id !== id)
    if (collection !== 'messages') clearNuxtData('icraft-cms-public')
    showToast(`"${label}" berhasil dihapus.`)
  }, { collection, id })
}

function markMessageStatus(message: any, status: 'unread' | 'read') {
  return runAction('Memperbarui pesan…', 'Gagal memperbarui status pesan.', async () => {
    const res = await $fetch<{ item: Record<string, any> }>(`/api/cms/messages/${message.id}`, {
      method: 'PUT',
      body: { status }
    })
    replaceItem('messages', res.item)
  }, { collection: 'messages', id: message.id })
}

const modal = reactive({
  open: false,
  type: '' as Exclude<CollectionId, 'messages'> | '',
  editId: '',
  title: '',
  form: {} as Record<string, any>
})

watch(editorDialog, dialog => {
  if (dialog && !dialog.open) dialog.showModal()
}, { flush: 'post' })

function closeModal(force = false) {
  if (busy.value && !force) return
  editorDialog.value?.close()
  modal.open = false
  modal.editId = ''
  modalError.value = ''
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
    role: item?.role || 'Anggota tim iCraft',
    shortRole: item?.shortRole || 'Tim iCraft',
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

function parseStackTokens(): string[] {
  return String(modal.form.stackText || '')
    .split(',')
    .map(s => s.trim())
    .filter(Boolean)
}

function hasStackToken(name: string): boolean {
  const target = name.toLowerCase()
  return parseStackTokens().some(token => token.toLowerCase() === target)
}

function toggleStackToken(name: string) {
  const tokens = parseStackTokens()
  const target = name.toLowerCase()
  const idx = tokens.findIndex(token => token.toLowerCase() === target)
  if (idx >= 0) {
    tokens.splice(idx, 1)
  } else {
    tokens.push(name)
  }
  modal.form.stackText = tokens.join(', ')
}

const newGalleryUrl = ref('')

function addGalleryUrl() {
  const url = newGalleryUrl.value.trim()
  if (!url) return
  if (!Array.isArray(modal.form.gallery)) modal.form.gallery = []
  if (!modal.form.gallery.includes(url)) {
    modal.form.gallery.push(url)
  }
  newGalleryUrl.value = ''
}

function removeGalleryPhoto(idx: number) {
  if (!Array.isArray(modal.form.gallery)) return
  modal.form.gallery.splice(idx, 1)
}

function handleGalleryUpload(event: Event) {
  const input = event.target as HTMLInputElement
  const files = Array.from(input.files || [])
  if (!files.length || busy.value) return

  return runAction('Mengunggah foto galeri…', 'Gagal mengunggah foto galeri.', async () => {
    try {
      if (!Array.isArray(modal.form.gallery)) modal.form.gallery = []
      for (const file of files) {
        const body = new FormData()
        body.append('folder', 'projects')
        body.append('file', file)
        const { url } = await $fetch<{ url: string }>('/api/upload', { method: 'POST', body })
        if (url && !modal.form.gallery.includes(url)) {
          modal.form.gallery.push(url)
        }
      }
    } finally {
      input.value = ''
    }
  })
}

function openProjectModal(item?: any) {
  modal.type = 'projects'
  modal.editId = item?.id || ''
  modal.title = item ? `Edit Proyek: ${item.title}` : 'Tambah Proyek Portofolio Baru'
  newGalleryUrl.value = ''
  modal.form = {
    title: item?.title || '',
    category: item?.category || 'Web App / Enterprise',
    group: item?.group || 'Enterprise & Instansi',
    icon: item?.icon || 'fa-solid fa-layer-group',
    metric: item?.metric || 'Production Ready',
    desc: item?.desc || '',
    stackText: Array.isArray(item?.stack) ? item.stack.join(', ') : 'Nuxt, Vue.js, Tailwind CSS',
    image: item?.image || '',
    gallery: Array.isArray(item?.gallery) ? [...item.gallery] : [],
    detailClient: item?.details?.client || '',
    detailYear: item?.details?.year || '',
    detailDuration: item?.details?.duration || '',
    detailRole: item?.details?.role || '',
    detailChallenge: item?.details?.challenge || '',
    detailSolution: item?.details?.solution || '',
    detailFeaturesText: Array.isArray(item?.details?.features) ? item.details.features.join('\n') : '',
    detailResultsText: Array.isArray(item?.details?.results)
      ? item.details.results.map((r: any) => `${r.value} | ${r.label}`).join('\n')
      : '',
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

function handleFileUpload(event: Event, folder: string, targetField: string) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file || busy.value) return

  return runAction('Mengunggah gambar…', 'Gagal mengunggah gambar.', async () => {
    try {
      const body = new FormData()
      body.append('folder', folder)
      body.append('file', file)
      const { url } = await $fetch<{ url: string }>('/api/upload', { method: 'POST', body })
      modal.form[targetField] = url
    } finally {
      input.value = ''
    }
  })
}

function submitModal() {
  const collection = modal.type
  if (!collection) return
  const payload = { ...modal.form }

  if (collection === 'team') {
    payload.skills = String(payload.skillsText || '').split(',').map(s => s.trim()).filter(Boolean)
    delete payload.skillsText
  }

  if (collection === 'projects') {
    payload.stack = String(payload.stackText || '').split(',').map(s => s.trim()).filter(Boolean)
    payload.gallery = Array.isArray(payload.gallery)
      ? [...new Set(payload.gallery.map((s: any) => String(s || '').trim()).filter(Boolean))]
      : []
    const features = String(payload.detailFeaturesText || '')
      .split(/\r?\n/)
      .map(s => s.trim())
      .filter(Boolean)
    const results = String(payload.detailResultsText || '')
      .split(/\r?\n/)
      .map(line => line.split('|').map(s => s.trim()))
      .filter(([val, lbl]) => Boolean(val && lbl))
      .map(([value, label]) => ({ value, label }))
    payload.details = {
      client: String(payload.detailClient || '').trim(),
      year: String(payload.detailYear || '').trim(),
      duration: String(payload.detailDuration || '').trim(),
      role: String(payload.detailRole || '').trim(),
      challenge: String(payload.detailChallenge || '').trim(),
      solution: String(payload.detailSolution || '').trim(),
      features,
      results
    }
    delete payload.stackText
    delete payload.detailClient
    delete payload.detailYear
    delete payload.detailDuration
    delete payload.detailRole
    delete payload.detailChallenge
    delete payload.detailSolution
    delete payload.detailFeaturesText
    delete payload.detailResultsText
  }

  if (collection === 'clients') {
    payload.url = String(payload.url || '').trim().replace(/^https?:\/\//, '') || null
  }

  return runAction('Menyimpan item…', 'Gagal menyimpan data.', async () => {
    if (modal.editId) {
      const { item } = await $fetch<{ item: Record<string, any> }>(`/api/cms/${collection}/${modal.editId}`, { method: 'PUT', body: payload })
      replaceItem(collection, item)
      showToast('Data berhasil diperbarui.')
    } else {
      const { item } = await $fetch<{ item: Record<string, any> }>(`/api/cms/${collection}`, { method: 'POST', body: payload })
      const list = collections[collection]
      list.value = [...list.value, item]
      clearNuxtData('icraft-cms-public')
      showToast('Data baru berhasil ditambahkan.')
    }
    closeModal(true)
  }, modal.editId ? { collection, id: modal.editId } : undefined)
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
.admin-field:focus {
  outline: none;
  border-color: #1472FF;
  box-shadow: 0 0 0 3px rgba(20, 114, 255, 0.12);}
.icon-action-btn:hover:not(:disabled) {
  background: #1472FF;
  color: #ffffff;}
.btn-primary:hover {
  background: #0f5ed6;}
.btn-secondary:hover {
  background: #e2e8f0;}
.toast-fade-enter-active,
.toast-fade-leave-active {
  transition: all 0.25s ease;}
.toast-fade-enter-from,
.toast-fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);}

.admin-shell {
  font-family: Inter, system-ui, sans-serif;
  --admin-border: #dce5f0;
  --admin-blue: #174fc9;
}

.admin-workspace { display: grid; grid-template-columns: minmax(0, 1fr); }
.admin-sidebar { display: flex; flex-direction: column; justify-content: space-between; min-width: 0; background: #fff; border-bottom: 1px solid var(--admin-border); }
.admin-nav { padding: .75rem; }
.admin-nav-link { display: flex; align-items: center; justify-content: space-between; gap: .5rem; min-height: 2.75rem; padding: .5rem .65rem; border-radius: .55rem; border: 1px solid transparent; color: #44556c; font-size: .85rem; font-weight: 650; }
.admin-nav-link + .admin-nav-link { margin-top: .15rem; }
.admin-nav-link:hover { background: #f1f5fa; color: #14253e; }
.admin-nav-link.is-current { background: #eaf1ff; border-color: #cddcf8; color: #1746a2; box-shadow: inset .2rem 0 #356ee2; }
.admin-main { width: min(100%, 94rem); min-width: 0; margin-inline: auto; padding: clamp(1rem, 3vw, 2.5rem); }
.admin-card { min-width: 0; border: 1px solid var(--admin-border); border-radius: .85rem; background: #fff; box-shadow: 0 1px 3px #1c355909; }
.admin-item { min-width: 0; border: 1px solid var(--admin-border); border-radius: .75rem; padding: .9rem; display: flex; flex-direction: column; justify-content: space-between; overflow-wrap: anywhere; }
.admin-stat { text-align: left; cursor: pointer; transition: border-color .15s, background .15s; }
.admin-stat:not(:disabled):hover { background: #f4f8ff; border-color: #97b5e8; }
.admin-empty { padding: 1rem; border: 1px dashed #b8c6da; border-radius: .65rem; color: #44556c; font-size: .87rem; }
.admin-load-error { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: .75rem; padding: 1.1rem; color: #44556c; font-size: .9rem; }
.admin-card-actions { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .35rem .55rem; border-top: 1px solid #e7edf5; padding-top: .65rem; }
.admin-row-action, .admin-visibility { min-height: 2.5rem; display: inline-flex; align-items: center; justify-content: center; gap: .35rem; border-radius: .5rem; padding: .35rem .6rem; font-size: .78rem; font-weight: 700; cursor: pointer; }
.admin-row-action { background: #edf3ff; color: #1746a2; }
.admin-row-danger { background: #fff0ee; color: #a62a24; }
.admin-row-action:hover, .admin-visibility:hover { filter: brightness(.95); }
.admin-visibility { background: #eef2f7; color: #44556c; }
.admin-visibility.is-active { background: #e3f7ee; color: #08634b; }
.admin-visibility i { margin: 0; }
.admin-shell button:disabled { cursor: not-allowed; opacity: .5; }
.admin-shell [aria-busy="true"] button:disabled { cursor: wait; }
.admin-shell :is(a, button, input, textarea, select):focus-visible { outline: 2px solid #4279e7; outline-offset: 2px; }
.admin-field { width: 100%; padding: .6rem .8rem; border: 1px solid #aebcd0; background: #fff; color: #0f172a; min-height: 2.75rem; border-radius: .6rem; font-size: .95rem; transition: border-color .15s, box-shadow .15s; }
.admin-label { display: block; color: #43536a; margin-bottom: .35rem; font-weight: 700; text-transform: none; letter-spacing: 0; font-size: .82rem; }
.icon-action-btn { display: inline-flex; align-items: center; justify-content: center; border-radius: .5rem; background: #eef3fa; color: #44556c; cursor: pointer; width: 2.5rem; height: 2.5rem; flex: none; transition: background .15s, color .15s; }
.admin-menu-icon { width: 1rem; height: .75rem; border-block: 2px solid currentColor; position: relative; }
.admin-menu-icon::after { content: ''; position: absolute; top: calc(50% - 1px); left: 0; right: 0; height: 2px; background: currentColor; }
.admin-menu-icon.is-open { height: 2px; border: 0; background: currentColor; transform: rotate(45deg); }
.admin-menu-icon.is-open::after { transform: rotate(90deg); }
.admin-chevron { width: .43rem; height: .43rem; border-right: 2px solid currentColor; border-top: 2px solid currentColor; transform: rotate(45deg); }
.admin-chevron.points-left { transform: rotate(-135deg); }
.admin-chevron.points-up { transform: rotate(-45deg); }
.admin-chevron.points-down { transform: rotate(135deg); }
.admin-item-with-preview { padding: 0; overflow: hidden; }
.admin-card-actions-inset { padding: .65rem .9rem; background: #f7f9fd; }
.btn-primary, .btn-secondary { padding: .55rem .95rem; font-size: .86rem; font-weight: 700; cursor: pointer; min-height: 2.75rem; border-radius: .58rem; }
.btn-primary { background: var(--admin-blue); color: #fff; }
.btn-secondary { background: #edf2f8; color: #44556c; }

.admin-progress {
  position: fixed;
  z-index: 80;
  bottom: max(1rem, env(safe-area-inset-bottom));
  left: 50%;
  transform: translateX(-50%);
  max-width: calc(100% - 2rem);
  padding: .75rem 1rem;
  border: 1px solid #bcd1f3;
  border-radius: .7rem;
  background: #ebf3ff;
  color: #132f67;
  box-shadow: 0 6px 18px #253b6720;
  display: flex;
  align-items: center;
  gap: .6rem;
  font-size: .85rem;
  font-weight: 700;
}
.admin-dialog { margin: auto; width: min(calc(100% - 2rem), 42rem); max-height: calc(100dvh - 2rem); border: 1px solid var(--admin-border); border-radius: 1rem; color: #162239; background: #fff; overflow-y: auto; overscroll-behavior: contain; }
.admin-dialog::backdrop { background: #14213a80; }
.admin-dialog-panel { padding: clamp(1rem, 3.5vw, 1.6rem); }
.admin-dialog-header { display: flex; align-items: center; justify-content: space-between; gap: .65rem; border-bottom: 1px solid var(--admin-border); padding-bottom: .8rem; margin-bottom: 1rem; }
.admin-dialog fieldset { min-width: 0; }
.admin-dialog-title { display: grid; gap: .2rem; align-content: center; min-height: 2.75rem; }
.admin-dialog-status { display: inline-flex; align-items: center; gap: .45rem; color: var(--admin-blue); font-size: .79rem; font-weight: 650; }
.admin-dialog-error { padding: .6rem .8rem; border-radius: .55rem; background: #fff0ee; color: #a62a24; font-size: .85rem; margin-bottom: .9rem; }

.admin-spinner {
  display: inline-block;
  flex: none;
  width: .95rem;
  height: .95rem;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: admin-spin .75s linear infinite;
}
.admin-spinner-small { width: .78rem; height: .78rem; }
.admin-main, .admin-dialog-panel, [data-pending-item] { position: relative; }
.admin-dialog { isolation: isolate; }
.admin-dialog[data-working]::before { position: sticky; top: 0; display: block; margin-bottom: -3px; }
[data-working]::before, [data-pending-item]::before {
  content: '';
  position: absolute;
  inset: 0 0 auto;
  height: 3px;
  z-index: 2;
  pointer-events: none;
  background: linear-gradient(100deg, #c1d5f8 25%, #2f75e9 50%, #c1d5f8 75%) 100% 0 / 240% 100%;
  animation: admin-progress-sweep 1.2s ease-in-out infinite;
}
[data-pending-item]::before { inset-inline: .5rem; border-radius: 999px; }
[data-pending-item] { box-shadow: 0 0 0 1px #c5dafa; }

.admin-status-enter-active, .admin-status-leave-active { transition: opacity .16s ease, translate .16s ease; }
.admin-status-enter-from, .admin-status-leave-to { opacity: 0; translate: 0 .35rem; }

@media (prefers-reduced-motion: no-preference) {
  .admin-content { animation: admin-content-in .22s cubic-bezier(.2, .75, .3, 1); }
}

@media (prefers-reduced-motion: reduce) {
  .admin-spinner, [data-working]::before, [data-pending-item]::before { animation: none; }
}

@keyframes admin-content-in {
  from { opacity: .72; translate: 0 .25rem; }
  to { opacity: 1; translate: 0 0; }
}
@keyframes admin-progress-sweep { to { background-position: -140% 0; } }
@keyframes admin-spin { to { rotate: 1turn; } }

@media (max-width: 39.99rem) {
  .admin-content :is(.admin-card, form.admin-card).p-6 { padding: 1rem; }
  .admin-field { font-size: 1rem; }
}
@media (min-width: 64rem) {
  .admin-workspace { grid-template-columns: clamp(13.5rem, 19vw, 16rem) minmax(0, 1fr); align-items: start; }
  .admin-sidebar { position: sticky; top: 0; min-height: 100dvh; max-height: 100dvh; overflow: auto; border-bottom: 0; border-right: 1px solid var(--admin-border); }
  .admin-menu-toggle.icon-action-btn { display: none; }
}
</style>
