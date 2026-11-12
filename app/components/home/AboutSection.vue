<template>
  <section id="about-section" class="about-wrapper relative w-full overflow-x-clip">
    <!-- Top Gradient Bridge: Transparent (from 3D scene) -> Ethereal Ice-Blue Mist (z-[2], behind 3D iCraft text z-[10]) -->
    <div class="gradient-bridge relative z-[2] w-full h-[180px] md:h-[280px] pointer-events-none"></div>

    <!-- Main Atmospheric Ice-Blue & Frosted Glass Surface -->
    <div class="about-surface relative w-full pb-28 md:pb-24">
      <!-- Background Sky/Mist Fill & Aurora Orbs at z-[2] (sits BEHIND the expanding 3D iCraft text at z-[10]!) -->
      <div class="about-bg-layer absolute inset-0 overflow-hidden pointer-events-none z-[2]">
        <div class="ambient-orb orb-cyan"></div>
        <div class="ambient-orb orb-azure"></div>
        <div class="ambient-orb orb-frost"></div>
        <div class="ambient-orb orb-bottom"></div>
      </div>

      <!-- ═══════════════════════════════════════════════════════════════════
           1. BLUEBIRD-INSPIRED HERO STAGE WITH ROTATING 3D CRYSTAL CENTERPIECE (z-20: sits IN FRONT OF the expanding 3D iCraft text!)
           ═══════════════════════════════════════════════════════════════════ -->
      <div class="hero-stage relative z-20 max-w-[1320px] mx-auto pl-12 pr-4 sm:px-6 md:px-10 pt-6 md:pt-14 pb-16 md:pb-20">
        <!-- Fallback Watermark only when visiting /about standalone route -->
        <div v-if="standalone" class="watermark-text select-none pointer-events-none" aria-hidden="true">
          iCraft
        </div>

        <!-- Centerpiece: Slowly Rotating 3D Multi-Faceted Crystal -->
        <div class="crystal-stage-wrapper pointer-events-none select-none">
          <!-- Back Glow Halo -->
          <div class="crystal-halo"></div>
          <div class="crystal-halo-inner"></div>

          <!-- 3D Scene Container -->
          <div class="crystal-scene">
            <div class="crystal-rig">
              <!-- Outer Floating Crystal Shards -->
              <div class="crystal-shard shard-1"></div>
              <div class="crystal-shard shard-2"></div>
              <div class="crystal-shard shard-3"></div>
              <div class="crystal-shard shard-4"></div>

              <!-- Inner Glowing Core -->
              <div class="crystal-core"></div>

              <!-- Upper Pyramid Facets (4 faces) -->
              <div class="crystal-face upper-face face-front"></div>
              <div class="crystal-face upper-face face-right"></div>
              <div class="crystal-face upper-face face-back"></div>
              <div class="crystal-face upper-face face-left"></div>

              <!-- Lower Inverted Pyramid Facets (4 faces) -->
              <div class="crystal-face lower-face face-front"></div>
              <div class="crystal-face lower-face face-right"></div>
              <div class="crystal-face lower-face face-back"></div>
              <div class="crystal-face lower-face face-left"></div>

              <!-- Equatorial Refractive Ring -->
              <div class="crystal-ring"></div>
            </div>
          </div>

          <!-- Dreamy Bottom Mist Blur (Blends base of crystal into glass cards) -->
          <div class="crystal-mist-fade"></div>
        </div>

        <!-- Left Editorial Headline & Pill CTAs + Right Floating Avatar Pill -->
        <div class="relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mt-[240px] md:mt-[310px] mb-10">
          <!-- Left Column: Editorial Headline & Dual Pill Buttons -->
          <div class="lg:col-span-6">
            <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-tag mb-4">
              <span class="w-2 h-2 rounded-full bg-[#00d2ff] animate-pulse"></span>
              <span class="text-xs font-semibold tracking-wider uppercase text-slate-700">{{ settings.heroBadge || 'Digital Crafters Studio' }}</span>
            </div>
            <h2 class="hero-editorial-title text-4xl sm:text-5xl md:text-[3.6rem] leading-[1.08] tracking-tight text-slate-900 mb-4">
              {{ settings.heroTitleLine1 || 'Innovation' }}
              <span class="block font-light text-slate-600/90 pl-4 md:pl-8">
                <em class="font-serif not-italic text-[#1472FF]/80">&amp;</em> {{ settings.heroTitleLine2 || 'architecture' }}
              </span>
            </h2>
            <p class="text-slate-600 text-sm md:text-base max-w-[380px] leading-relaxed mb-7">
              {{ settings.heroDescription || 'Kami berada di garis depan dalam menyatukan rekayasa perangkat lunak modern, estetika 3D interaktif, dan infrastruktur cloud berkecepatan tinggi.' }}
            </p>

            <!-- Dual Pill CTA Buttons (Cobalt Pill with Circle Arrow + Frosted White Pill) -->
            <div class="flex flex-wrap items-center gap-3.5">
              <NuxtLink to="/portfolio" class="btn-cobalt-pill group">
                <span>Our Solutions</span>
                <span class="btn-cobalt-circle group-hover:translate-x-0.5">
                  <i class="fa-solid fa-chevron-right text-xs"></i>
                </span>
              </NuxtLink>
              <button
                type="button"
                class="btn-frost-pill"
                data-track-label="Contact Us (Hero CTA)"
                data-track-category="cta"
                @click="$emit('open-contact')"
              >
                Contact us
              </button>
            </div>
          </div>

          <!-- Right Column: Floating Glass Avatar Stack Pill -->
          <div class="lg:col-span-6 flex lg:justify-end items-end">
            <div class="avatar-glass-pill">
              <div class="flex -space-x-2.5">
                <div class="avatar-circle bg-gradient-to-br from-sky-400 to-blue-600">I</div>
                <div class="avatar-circle bg-gradient-to-br from-cyan-400 to-teal-600">A</div>
                <div class="avatar-circle bg-gradient-to-br from-indigo-400 to-blue-700">R</div>
                <div class="avatar-circle bg-gradient-to-br from-blue-500 to-sky-300">S</div>
              </div>
              <div class="text-sm text-slate-700 pl-3 pr-2">
                <span class="text-slate-500 font-medium">{{ settings.activePartnersLabel || 'Active partners' }}</span>
                <strong class="ml-1.5 text-slate-900 font-bold">{{ settings.activePartnersStat || '+150' }}</strong>
              </div>
            </div>
          </div>
        </div>

        <!-- Bottom Trio of Anti-Mainstream Glass & Cutout Cards Overlapping Crystal Base -->
        <div class="relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <!-- Card 1 (Left): Pure Frosted Translucent Glass Card with 3D Shield Emblem -->
          <div class="lg:col-span-5 glass-bento-card p-6 md:p-7 group">
            <button type="button" class="corner-arrow-btn" aria-label="Explore Security" @click="$emit('open-contact')">
              <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
            </button>
            <div class="flex items-center gap-5">
              <!-- 3D Glass Shield / Lock Visual -->
              <div class="glass-emblem-3d shrink-0">
                <div class="emblem-inner">
                  <i class="fa-solid fa-shield-halved text-2xl text-white drop-shadow"></i>
                </div>
                <div class="emblem-ring"></div>
              </div>
              <div>
                <span class="inline-block px-3 py-1 rounded-full text-[11px] font-semibold bg-white/45 text-slate-700 border border-white/60 mb-2.5">
                  {{ settings.card1Badge || 'Perfect Reliability' }}
                </span>
                <h3 class="text-xl md:text-2xl font-bold text-slate-900 leading-snug">
                  {{ settings.card1Title || 'Arsitektur cloud dengan proteksi total' }}
                </h3>
              </div>
            </div>
          </div>

          <!-- Card 2 (Center): Anti-Mainstream Stepped Pedestal Cutout Card with 3D Orb -->
          <div class="lg:col-span-3 stepped-cutout-wrapper">
            <!-- Top-Left Raised Pedestal Tab -->
            <div class="stepped-pedestal-tab">
              <div class="orb-3d-sphere">
                <div class="orb-swirl"></div>
              </div>
              <!-- Concave Fillet Curve connecting tab to main body -->
              <svg class="pedestal-fillet" viewBox="0 0 32 32" fill="none">
                <path d="M0 0 C0 18 14 32 32 32 L0 32 Z" fill="rgba(255, 255, 255, 0.9)" />
              </svg>
            </div>

            <!-- Floating Arrow Button in the Cutout Notch -->
            <NuxtLink to="/pricing" class="stepped-notch-arrow" title="Lihat Hosting">
              <i class="fa-solid fa-arrow-right -rotate-45 text-xs"></i>
            </NuxtLink>

            <!-- Main Card Body -->
            <div class="stepped-card-body">
              <h3 class="text-lg md:text-xl font-bold text-slate-900 leading-tight mb-2">
                {{ settings.card2Title || 'Integrated Cloud & DevOps' }}
              </h3>
              <p class="text-xs md:text-sm text-slate-500 leading-relaxed">
                {{ settings.card2Desc || 'Otomatisasi deployment instan dan pengelolaan server skala penuh untuk proyek Anda.' }}
              </p>
            </div>
          </div>

          <!-- Card 3 (Right): Frosted Glass Big Stat Card -->
          <div class="lg:col-span-4 glass-bento-card p-6 md:p-7 flex flex-col justify-between min-h-[190px]">
            <div class="flex justify-between items-start">
              <div class="text-5xl md:text-6xl font-light tracking-tight text-slate-900 font-display">
                {{ settings.uptimeStat || '99.9' }}<span class="text-3xl md:text-4xl text-[#1472FF]">%</span>
              </div>
              <button type="button" class="corner-arrow-btn static-pos" aria-label="Stats" @click="$emit('open-contact')">
                <i class="fa-solid fa-arrow-right -rotate-45 text-xs"></i>
              </button>
            </div>
            <p class="text-xs md:text-sm text-slate-600 leading-relaxed mt-4 max-w-[260px]">
              {{ settings.uptimeDesc || 'Bergabunglah bersama klien kami dalam mendefinisikan ulang masa depan produk digital berkecepatan tinggi.' }}
            </p>
          </div>
        </div>
      </div>

      <!-- ═══════════════════════════════════════════════════════════════════
           2. VISI & MISI — ASYMMETRIC NOTCHED GLASS BENTO
           ═══════════════════════════════════════════════════════════════════ -->
      <div class="max-w-[1320px] mx-auto px-5 md:px-10 py-14 relative z-20">
        <div class="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span class="glass-tag px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#1472FF]">
              {{ settings.visionSectionTag || 'Our DNA & Direction' }}
            </span>
            <h3 class="text-3xl md:text-4xl font-bold text-slate-900 mt-3 tracking-tight">
              {{ settings.visionSectionTitle1 || 'Visi &' }} <span class="text-gradient-blue">{{ settings.visionSectionTitle2 || 'Pilar Komitmen' }}</span>
            </h3>
          </div>
          <p class="text-slate-600 text-sm md:text-base max-w-[440px]">
            {{ settings.visionSectionSubtitle || 'Dirancang dengan presisi tinggi, memadukan transparansi kaca berlapis dengan performa perangkat lunak tanpa kompromi.' }}
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-7">
          <!-- Visi Card: Anti-Mainstream Top-Right Cutout Shape -->
          <div class="lg:col-span-6 notched-glass-card p-8 md:p-10 relative group">
            <div class="notched-corner-badge">
              <i class="fa-solid fa-eye text-[#1472FF]"></i>
            </div>
            <span class="text-xs font-bold uppercase tracking-widest text-[#1472FF]/80 block mb-2">
              {{ settings.visionBadge || '01 / VISION STATEMENT' }}
            </span>
            <h4 class="text-2xl md:text-3xl font-bold text-slate-900 mb-4 leading-snug">
              {{ settings.visionTitle || 'Katalisator Transformasi Digital Masa Depan' }}
            </h4>
            <p class="text-slate-600 leading-relaxed mb-6 text-sm md:text-base">
              {{ settings.visionDescription || 'Menjadi studio teknologi terdepan di Asia Tenggara yang menjembatani imajinasi visual 3D dengan arsitektur perangkat lunak skala enterprise—menciptakan produk yang tidak hanya cepat, tetapi juga tak terlupakan.' }}
            </p>
            <div class="flex flex-wrap gap-2.5 pt-2">
              <span
                v-for="chip in (settings.visionChips?.length ? settings.visionChips : ['Silicon Valley Standard', 'Zero-Latency UI', 'Cloud Native'])"
                :key="chip"
                class="glass-chip"
              >
                {{ chip }}
              </span>
            </div>
          </div>

          <!-- Pilar Card: Frosted Multi-Layer Stack (6 Pilar iCraft) -->
          <div class="lg:col-span-6 glass-bento-card p-7 md:p-9 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between mb-5">
                <div>
                  <span class="text-xs font-bold uppercase tracking-widest text-[#1472FF]/80 block mb-1">
                    {{ settings.pillarsBadge || '02 / OUR PILLARS' }}
                  </span>
                  <h4 class="text-2xl font-bold text-slate-900">{{ settings.pillarsHeading || 'Enam Pilar iCraft' }}</h4>
                </div>
                <div class="w-11 h-11 rounded-2xl bg-white/60 border border-white flex items-center justify-center text-[#1472FF] shadow-sm">
                  <i class="fa-solid fa-shapes text-lg"></i>
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div
                  v-for="(pilar, idx) in pillars"
                  :key="idx"
                  class="inner-frost-tile p-3.5 rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[#1472FF]/30"
                >
                  <div class="flex items-center gap-2.5 mb-1.5">
                    <span class="w-6 h-6 rounded-lg bg-[#1472FF]/12 text-[#1472FF] text-xs font-black flex items-center justify-center tracking-wider font-mono shrink-0">
                      {{ pilar.letter }}
                    </span>
                    <h5 class="font-bold text-slate-800 text-sm tracking-tight">{{ pilar.title }}</h5>
                  </div>
                  <p class="text-xs text-slate-600 leading-relaxed">{{ pilar.desc }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ═══════════════════════════════════════════════════════════════════
           3. CORE STRENGTHS & JOURNEY — FLOATING GLASS CAPSULES
           ═══════════════════════════════════════════════════════════════════ -->
      <div class="max-w-[1320px] mx-auto px-5 md:px-10 py-12 relative z-20">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="(item, idx) in strengths"
            :key="item.title"
            class="strength-glass-card p-6 md:p-7 flex flex-col justify-between"
            :class="{ 'lg:translate-y-6': idx % 2 === 1 }"
          >
            <div>
              <div class="flex items-center justify-between mb-6">
                <div class="w-12 h-12 rounded-2xl glass-icon-orb flex items-center justify-center text-white text-lg">
                  <i :class="item.icon"></i>
                </div>
                <span class="text-xs font-bold text-slate-400 tracking-widest">0{{ idx + 1 }}</span>
              </div>
              <h4 class="text-lg font-bold text-slate-900 mb-2">{{ item.title }}</h4>
              <p class="text-xs md:text-sm text-slate-600 leading-relaxed">{{ item.desc }}</p>
            </div>
            <div class="mt-6 pt-4 border-t border-white/50 flex items-center justify-between text-xs font-semibold text-[#1472FF]">
              <span>{{ item.tag }}</span>
              <i class="fa-solid fa-arrow-right -rotate-45"></i>
            </div>
          </div>
        </div>
      </div>

      <!-- ═══════════════════════════════════════════════════════════════════
           4. MEET THE CRAFTERS — EXPANDING PORTRAIT ACCORDION GALLERY (iCraft Theme)
           ═══════════════════════════════════════════════════════════════════ -->
      <div class="max-w-[1320px] mx-auto px-5 md:px-10 pt-16 pb-12 relative z-20">
        <div class="text-center max-w-[620px] mx-auto mb-12">
          <span class="glass-tag px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#1472FF]">
            {{ settings.teamSectionTag || 'The Minds Behind iCraft' }}
          </span>
          <h3 class="text-3xl md:text-4xl font-bold text-slate-900 mt-3 mb-3 tracking-tight">
            {{ settings.teamSectionTitle1 || 'Tim Arsitek' }} <span class="text-gradient-blue">{{ settings.teamSectionTitle2 || '& Kreator' }}</span>
          </h3>
          <p class="text-slate-600 text-sm md:text-base">
            {{ settings.teamSectionSubtitle || 'Kombinasi engineer sistem, desainer produk interaktif, dan spesialis cloud.' }}
          </p>
        </div>

        <!-- Expanding Portrait Cards Row (8 Team Members, Zero-Reflow GPU Accordion) -->
        <div
          class="team-accordion-row"
          @pointermove="onTeamRowPointerMove"
          @mouseleave="clearHoverTimer"
        >
          <div
            v-for="(member, idx) in team"
            :key="member.name"
            class="team-accordion-card group"
            :class="{
              'is-active': activeTeamIndex === idx,
              'is-id-card': member.isIdCard
            }"
            role="button"
            tabindex="0"
            :aria-expanded="activeTeamIndex === idx"
            @click="selectTeamMember(idx)"
            @pointerenter="onCardPointerEnter(idx, $event)"
            @keydown.enter.prevent="selectTeamMember(idx)"
            @keydown.space.prevent="selectTeamMember(idx)"
          >
            <!-- Fixed-Dimension Portrait Stage (Matches 662x1024 ID Card Aspect Ratio, Zero-Reflow GPU Transition) -->
            <div class="team-photo-stage" :class="{ 'is-id-stage': member.isIdCard }">
              <img
                v-if="member.photo"
                :src="member.photo"
                :alt="member.name"
                class="team-card-photo"
                :class="{ 'is-id-photo': member.isIdCard }"
                :style="!member.isIdCard ? { objectPosition: member.objectPosition || 'center 20%' } : undefined"
                loading="lazy"
              />
              <!-- Sleek iCraft Studio Placeholder for Upcoming ID Cards -->
              <div v-else class="team-card-placeholder">
                <div class="placeholder-glow"></div>
                <div class="placeholder-avatar-ring">
                  <span class="placeholder-initial">{{ member.initial }}</span>
                </div>
                <span class="placeholder-badge">ID Card Menyusul</span>
              </div>

              <!-- For Official ID Cards: Role Pill Locked to ID Card Template Coordinate (Right Below "Crafter") -->
              <div
                v-if="member.isIdCard"
                class="team-id-role-badge"
                :class="{ 'is-visible': activeTeamIndex === idx }"
              >
                <span class="w-1.5 h-1.5 rounded-full bg-cyan-300"></span>
                <span>{{ member.role }}</span>
              </div>
            </div>

            <!-- iCraft Atmospheric Gradient Overlay (Fades out completely when an ID Card is expanded) -->
            <div class="team-card-overlay"></div>

            <!-- Top Bar: Number Pill (01..08) + Action Arrow on Active Card -->
            <div class="team-card-topbar">
              <span class="team-number-badge">
                {{ String(idx + 1).padStart(2, '0') }}
              </span>

              <button
                type="button"
                class="team-active-arrow"
                :class="{ 'is-visible': activeTeamIndex === idx }"
                :title="`Hubungi ${member.name}`"
                @click.stop="$emit('open-contact')"
              >
                <i class="fa-solid fa-arrow-right -rotate-45 text-xs"></i>
              </button>
            </div>

            <!-- Bottom Content: Both layers remain mounted with fixed inner width so text NEVER wraps/shifts during flex animation -->
            <div class="team-card-bottom">
              <!-- Expanded Meta (Only shown for non-ID-Card photos since ID Cards already have printed Name & Crafter) -->
              <div
                v-if="!member.isIdCard"
                class="team-expanded-meta"
                :class="{ 'is-visible': activeTeamIndex === idx }"
              >
                <span class="team-role-pill">
                  <span class="w-1.5 h-1.5 rounded-full bg-cyan-300"></span>
                  {{ member.role }}
                </span>
                <h4 class="team-name-expanded">{{ member.name }}</h4>
              </div>

              <!-- Collapsed Meta (Compact single/dual-line label when narrow strip) -->
              <div class="team-collapsed-meta" :class="{ 'is-visible': activeTeamIndex !== idx }">
                <h4 class="team-name-collapsed">{{ member.shortName || member.name }}</h4>
                <p class="team-role-collapsed">{{ member.shortRole || member.role }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Bottom Synchronized Info Bar (Bio + Skills + Pagination Controls) -->
        <div v-if="activeMember" class="team-bottom-bar mt-7 pt-2">
          <!-- Left: Active Member Bio -->
          <div class="team-bio-col">
            <p :key="activeMember.name" class="team-bio-text">
              {{ activeMember.bio }}
            </p>
          </div>

          <!-- Center: Active Member Skills / Fokus Utama -->
          <div class="team-skills-col">
            <span class="team-skills-label">SPESIALISASI &amp; KEAHLIAN</span>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="skill in activeMember.skills"
                :key="skill"
                class="team-skill-pill"
              >
                {{ skill }}
              </span>
            </div>
          </div>

          <!-- Right: Counter (02 / 05) + Prev / Next Buttons -->
          <div class="team-nav-col">
            <span class="team-counter">
              <strong class="text-slate-900 font-bold">{{ String(activeTeamIndex + 1).padStart(2, '0') }}</strong>
              <span class="mx-1 text-slate-400">/</span>
              <span>{{ String(team.length).padStart(2, '0') }}</span>
            </span>
            <div class="flex items-center gap-2.5">
              <button
                type="button"
                class="team-nav-btn"
                aria-label="Anggota Sebelumnya"
                @click="prevTeamMember"
              >
                <i class="fa-solid fa-arrow-left text-xs"></i>
              </button>
              <button
                type="button"
                class="team-nav-btn"
                aria-label="Anggota Selanjutnya"
                @click="nextTeamMember"
              >
                <i class="fa-solid fa-arrow-right text-xs"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- ═══════════════════════════════════════════════════════════════════
           5. BOTTOM GLASS CTA & COMPREHENSIVE FOOTER CARD
           ═══════════════════════════════════════════════════════════════════ -->
      <footer class="max-w-[1320px] mx-auto px-5 md:px-10 pt-10 pb-16 relative z-20">
        <div class="cta-glass-banner p-7 sm:p-9 md:p-12">
          <!-- Top Row: CTA Headline & Action Buttons -->
          <div class="flex flex-col lg:flex-row items-center justify-between gap-8 pb-9 md:pb-11 border-b border-slate-300/45">
            <div class="max-w-[580px] text-center lg:text-left">
              <span class="inline-block px-3.5 py-1 rounded-full text-xs font-bold bg-white/70 text-[#1472FF] border border-white/90 mb-3">
                {{ settings.ctaBadge || 'READY TO COLLABORATE?' }}
              </span>
              <h3 class="text-2xl md:text-4xl font-bold text-slate-900 leading-tight mb-3">
                {{ settings.ctaHeadline || settings.ctaTitle || 'Wujudkan Visi Digital Anda Bersama iCraft' }}
              </h3>
              <p class="text-slate-600 text-sm md:text-base">
                {{ settings.ctaSubheadline || settings.ctaDesc || 'Mulai dari deployment tugas akhir hingga arsitektur cloud skala perusahaan, tim kami siap membantu Anda.' }}
              </p>
            </div>
            <div class="flex flex-wrap items-center justify-center gap-4 shrink-0">
              <button
                type="button"
                class="btn-cobalt-pill"
                data-track-label="Mulai Diskusi (Footer CTA)"
                data-track-category="cta"
                @click="$emit('open-contact')"
              >
                <span>Mulai Diskusi</span>
                <span class="btn-cobalt-circle">
                  <i class="fa-solid fa-paper-plane text-xs"></i>
                </span>
              </button>
              <NuxtLink to="/pricing" class="btn-frost-pill">
                Lihat Paket Hosting
              </NuxtLink>
            </div>
          </div>

          <!-- Middle Row: Multi-Column Footer Information (Brand, Navigation, Ecosystem, Contact & Office Address) -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 py-9 md:py-11">
            <!-- Col 1: Brand Identity & Social Links (4 cols) -->
            <div class="lg:col-span-4 flex flex-col justify-between">
              <div>
                <div class="flex items-center gap-3 mb-3.5">
                  <div class="w-10 h-10 rounded-xl bg-white shadow-sm border border-white/90 flex items-center justify-center p-1.5 shrink-0">
                    <img src="/favicon.png" alt="iCraft" class="w-full h-full object-contain" />
                  </div>
                  <div>
                    <div class="text-xl font-bold text-slate-900 leading-none font-['Fredoka',sans-serif]">
                      {{ settings.brandShort || 'iCraft.DS' }}
                    </div>
                    <div class="text-[10px] font-bold tracking-wider uppercase text-[#1472FF] mt-1">
                      {{ settings.legalName || 'PT. Nirmala Kreasi Bersama' }}
                    </div>
                  </div>
                </div>
                <p class="text-slate-600 text-xs md:text-sm leading-relaxed mb-5 max-w-[340px]">
                  {{ settings.footerBio || settings.heroLead || 'Unit teknologi kreatif dan rekayasa perangkat lunak modern yang memadukan pengalaman web 3D interaktif, aplikasi skala enterprise, serta infrastruktur cloud berkecepatan tinggi.' }}
                </p>
              </div>

              <!-- Social Links -->
              <div class="flex items-center gap-2.5">
                <a
                  :href="settings.instagramUrl || 'https://www.instagram.com/icraft.ds/'"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="footer-social-btn"
                  title="Instagram iCraft"
                  aria-label="Instagram"
                >
                  <i class="fa-brands fa-instagram text-sm"></i>
                </a>
                <a
                  :href="settings.tiktokUrl || 'https://www.tiktok.com/@icraft.ds'"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="footer-social-btn"
                  title="TikTok iCraft"
                  aria-label="TikTok"
                >
                  <i class="fa-brands fa-tiktok text-sm"></i>
                </a>
                <a
                  :href="`https://wa.me/${settings.whatsappNumber || '6285174264123'}`"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="footer-social-btn"
                  title="WhatsApp iCraft"
                  aria-label="WhatsApp"
                >
                  <i class="fa-brands fa-whatsapp text-sm"></i>
                </a>
                <a
                  :href="settings.githubUrl || 'https://github.com/icraftds'"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="footer-social-btn"
                  title="GitHub iCraft"
                  aria-label="GitHub"
                >
                  <i class="fa-brands fa-github text-sm"></i>
                </a>
                <a
                  :href="settings.linkedinUrl || 'https://www.linkedin.com/in/icraft-digital-service-3328b83b6'"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="footer-social-btn"
                  title="LinkedIn iCraft"
                  aria-label="LinkedIn"
                >
                  <i class="fa-brands fa-linkedin-in text-sm"></i>
                </a>
              </div>
            </div>

            <!-- Col 2: Navigasi & Layanan (2 cols) -->
            <div class="lg:col-span-2">
              <h4 class="footer-col-title">Navigasi</h4>
              <ul class="footer-link-list">
                <li>
                  <a href="#about-section" class="footer-link">Tentang Kami</a>
                </li>
                <li>
                  <NuxtLink to="/portfolio" class="footer-link">Portofolio Proyek</NuxtLink>
                </li>
                <li>
                  <NuxtLink to="/pricing" class="footer-link">Paket Cloud Hosting</NuxtLink>
                </li>
                <li>
                  <NuxtLink to="/portal" class="footer-link">Portal Ekosistem</NuxtLink>
                </li>
                <li>
                  <NuxtLink to="/buyuscoffee" class="footer-link">Buy Us Coffee</NuxtLink>
                </li>
                <li>
                  <button
                    type="button"
                    class="footer-link text-left"
                    data-track-label="Hubungi Tim Kami (Footer)"
                    data-track-category="cta"
                    @click="$emit('open-contact')"
                  >
                    Hubungi Tim Kami
                  </button>
                </li>
              </ul>
            </div>

            <!-- Col 3: Ekosistem & Solusi (2 cols) -->
            <div class="lg:col-span-2">
              <h4 class="footer-col-title">Ekosistem</h4>
              <ul class="footer-link-list">
                <li>
                  <a :href="settings.gamezUrl || 'https://gamez.icraftds.id'" target="_blank" rel="noopener noreferrer" class="footer-link inline-flex items-center gap-1.5">
                    <span>iC Game-Z</span>
                    <span class="px-1.5 py-0.5 text-[9px] font-bold rounded-full bg-[#1472FF]/15 text-[#1472FF]">EdTech</span>
                  </a>
                </li>
                <li>
                  <a :href="settings.marketUrl || 'https://market.icraftds.id'" target="_blank" rel="noopener noreferrer" class="footer-link">
                    iC-Market Digital
                  </a>
                </li>
                <li>
                  <a :href="settings.internshipUrl || 'https://internship.icraftds.id'" target="_blank" rel="noopener noreferrer" class="footer-link">
                    iC-Internship Program
                  </a>
                </li>
                <li>
                  <NuxtLink to="/portfolio" class="footer-link">Custom Web &amp; 3D UI</NuxtLink>
                </li>
                <li>
                  <NuxtLink to="/pricing" class="footer-link">Managed DevOps</NuxtLink>
                </li>
              </ul>
            </div>

            <!-- Col 4: Kontak Resmi & Alamat Kantor (4 cols) -->
            <div class="lg:col-span-4">
              <h4 class="footer-col-title">Kontak &amp; Alamat Kantor</h4>
              <div class="space-y-3.5">
                <!-- Email -->
                <a
                  :href="`mailto:${settings.email || 'icraft.digitals@gmail.com'}`"
                  class="footer-contact-item group"
                >
                  <div class="footer-contact-icon">
                    <i class="fa-solid fa-envelope text-xs"></i>
                  </div>
                  <div>
                    <span class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Email Resmi
                    </span>
                    <span class="text-xs md:text-sm font-semibold text-slate-800 group-hover:text-[#1472FF] transition-colors">
                      {{ settings.email || 'icraft.digitals@gmail.com' }}
                    </span>
                  </div>
                </a>

                <!-- WhatsApp / Telepon -->
                <a
                  :href="`https://wa.me/${settings.whatsappNumber || '6285174264123'}`"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="footer-contact-item group"
                >
                  <div class="footer-contact-icon">
                    <i class="fa-brands fa-whatsapp text-sm"></i>
                  </div>
                  <div>
                    <span class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Hotline WhatsApp
                    </span>
                    <span class="text-xs md:text-sm font-semibold text-slate-800 group-hover:text-[#1472FF] transition-colors">
                      {{ settings.phoneDisplay || '+62 851-7426-4123' }}
                    </span>
                  </div>
                </a>

                <!-- Alamat Kantor -->
                <div class="footer-contact-item items-start">
                  <div class="footer-contact-icon mt-0.5">
                    <i class="fa-solid fa-location-dot text-xs"></i>
                  </div>
                  <div>
                    <span class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Alamat Kantor
                    </span>
                    <p class="text-xs md:text-[13px] text-slate-600 leading-relaxed mt-0.5">
                      {{ settings.address || 'Jl. Mitra Sejati Raya C2 No.5, Cinunuk, Kec. Cileunyi, Kab. Bandung, Jawa Barat 40624' }}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Bottom Row: Copyright & Location -->
          <div class="pt-6 border-t border-slate-300/45 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p class="text-center sm:text-left">
              {{ settings.copyrightText || `© ${new Date().getFullYear()} iCraft Digital Service — PT. Nirmala Kreasi Bersama. Seluruh hak cipta dilindungi.` }}
            </p>
            <div class="flex items-center gap-4">
              <span class="font-medium text-slate-600">{{ settings.locationShort || 'Bandung, Indonesia' }}</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

defineProps<{
  standalone?: boolean
}>()

defineEmits<{
  (e: 'open-contact'): void
}>()

const activeTeamIndex = ref(0)
let hoverIntentTimer: ReturnType<typeof setTimeout> | null = null
let transitionCooldownUntil = 0
let lastPointerX = -1
let lastPointerY = -1
let lastTriggerX = -1
let lastTriggerY = -1

function clearHoverTimer() {
  if (hoverIntentTimer) {
    clearTimeout(hoverIntentTimer)
    hoverIntentTimer = null
  }
}

function selectTeamMember(idx: number) {
  clearHoverTimer()
  if (activeTeamIndex.value === idx) return
  activeTeamIndex.value = idx
  // Lock out synthetic pointerenter events while flex width transition is moving card borders
  transitionCooldownUntil = Date.now() + 520
}

function onTeamRowPointerMove(e: PointerEvent) {
  lastPointerX = e.clientX
  lastPointerY = e.clientY
}

function onCardPointerEnter(idx: number, e: PointerEvent) {
  if (e.pointerType === 'touch') return
  if (activeTeamIndex.value === idx) return

  // Ignore synthetic pointerenter caused by flex borders moving under a stationary cursor
  const movedDist = Math.hypot(e.clientX - lastTriggerX, e.clientY - lastTriggerY)
  if (Date.now() < transitionCooldownUntil && movedDist < 18) {
    return
  }

  clearHoverTimer()
  const enterX = e.clientX
  const enterY = e.clientY
  hoverIntentTimer = setTimeout(() => {
    // Only switch if pointer is still inside the row and hasn't wildly left
    if (Math.hypot(lastPointerX - enterX, lastPointerY - enterY) < 120) {
      lastTriggerX = lastPointerX
      lastTriggerY = lastPointerY
      activeTeamIndex.value = idx
      transitionCooldownUntil = Date.now() + 520
    }
  }, 110)
}

const { settings, pillars: cmsPillars, strengths: cmsStrengths, team: cmsTeam } = useCms()

interface Pillar {
  letter: string
  title: string
  desc: string
}

const defaultPillars: Pillar[] = [
  {
    letter: 'I',
    title: 'Innovative',
    desc: 'Kami akan berinovasi terhadap produk yang akan dibuat'
  },
  {
    letter: 'C',
    title: 'Creative',
    desc: 'Kami akan berkreasi terhadap produk yang akan dibuat'
  },
  {
    letter: 'R',
    title: 'Responsible',
    desc: 'Kami akan bertanggung jawab terhadap produk yang akan dibuat'
  },
  {
    letter: 'A',
    title: 'Accurate',
    desc: 'Kami akan membuat produk yang sesuai dengan keinginan'
  },
  {
    letter: 'F',
    title: 'Facilitative',
    desc: 'Sistem yang kami buat sudah teroptimisasi sehingga cepat saat dijalankan'
  },
  {
    letter: 'T',
    title: 'Trustworthy',
    desc: 'Kami terpercaya dalam menyajikan proses bisnis yang dibangun'
  }
]

const pillars = computed<Pillar[]>(() =>
  cmsPillars.value.length > 0 ? cmsPillars.value : defaultPillars
)

const defaultStrengths = [
  {
    icon: 'fa-solid fa-bolt',
    title: 'Ultra-Low Latency',
    desc: 'Optimasi aset dan arsitektur server modern yang memastikan waktu muat halaman dalam hitungan milidetik.',
    tag: 'Performance'
  },
  {
    icon: 'fa-solid fa-cubes',
    title: 'Modular Architecture',
    desc: 'Struktur microservices dan komponen terisolasi yang mudah diperluas seiring pertumbuhan bisnis Anda.',
    tag: 'Scalability'
  },
  {
    icon: 'fa-solid fa-wand-magic-sparkles',
    title: 'Avant-Garde Design',
    desc: 'Eksplorasi bentuk kaca asimetris, tipografi editorial, dan visual 3D yang membedakan brand Anda.',
    tag: 'Aesthetics'
  },
  {
    icon: 'fa-solid fa-headset',
    title: 'Dedicated Support',
    desc: 'Pendampingan teknis langsung dari engineer berpengalaman hingga aplikasi berjalan 100% lancar.',
    tag: 'Reliability'
  }
]

const strengths = computed(() =>
  cmsStrengths.value.length > 0 ? cmsStrengths.value : defaultStrengths
)

interface TeamMember {
  initial: string
  name: string
  shortName: string
  role: string
  shortRole: string
  photo: string
  isIdCard?: boolean
  objectPosition?: string
  bio: string
  skills: string[]
}

const defaultTeam: TeamMember[] = [
  {
    initial: 'MI',
    name: 'Muhammad Irsyaad Fatahilah',
    shortName: 'M. Irsyaad',
    role: 'Chief Executive Officer (CEO)',
    shortRole: 'CEO',
    photo: '/images/team/id-irsyaad.png',
    isIdCard: true,
    bio: 'Memimpin visi strategis, kemitraan bisnis, dan arah inovasi produk digital di PT. Nirmala Kreasi Bersama (iCraft Digital Service).',
    skills: ['Executive Leadership', 'Product Vision', 'Strategic Partnership']
  },
  {
    initial: 'CG',
    name: 'Cikal Gemintang Seya',
    shortName: 'Cikal G.',
    role: 'Chief Technology Officer (CTO)',
    shortRole: 'CTO',
    photo: '/images/team/cikal.jpg',
    isIdCard: false,
    objectPosition: 'center 18%',
    bio: 'Merancang arsitektur sistem terdistribusi, standar rekayasa perangkat lunak, serta infrastruktur cloud berkecepatan tinggi.',
    skills: ['System Architecture', 'Cloud Infrastructure', 'Fullstack Engineering']
  },
  {
    initial: 'FM',
    name: 'Fadhil Maulana',
    shortName: 'Fadhil M.',
    role: 'Chief Operating Officer (COO)',
    shortRole: 'COO',
    photo: '/images/team/id-fadhil.png',
    isIdCard: true,
    bio: 'Mengawal eksekusi operasional proyek, manajemen kualitas pengiriman produk, dan kelancaran kolaborasi lintas tim.',
    skills: ['Operations Management', 'Project Delivery', 'Quality Assurance']
  },
  {
    initial: 'RM',
    name: 'Rifqi Ahmad Maulana',
    shortName: 'Rifqi A.',
    role: 'Chief Marketing Officer (CMO)',
    shortRole: 'CMO',
    photo: '/images/team/id-rifki.png',
    isIdCard: true,
    bio: 'Membangun identitas brand iCraft, strategi pertumbuhan pasar digital, serta komunikasi kreatif yang berdampak luas.',
    skills: ['Brand Strategy', 'Growth Marketing', 'Creative Direction']
  },
  {
    initial: 'FA',
    name: 'Firdaus Arifin',
    shortName: 'Firdaus A.',
    role: 'Chief Financial Officer (CFO)',
    shortRole: 'CFO',
    photo: '/images/team/firdaus.jpg',
    isIdCard: false,
    objectPosition: 'center 20%',
    bio: 'Mengelola tata kelola keuangan korporasi, perencanaan investasi teknologi, dan keberlanjutan bisnis jangka panjang.',
    skills: ['Corporate Finance', 'Risk Management', 'Business Planning']
  },
  {
    initial: 'MI',
    name: 'Muhammad Iqbal Januar',
    shortName: 'M. Iqbal',
    role: 'Crafter / Member iCraft',
    shortRole: 'Crafter',
    photo: '/images/team/id-iqbal.png',
    isIdCard: true,
    bio: 'Engineer serba bisa yang siap mengeksekusi berbagai kebutuhan teknis, integrasi fitur lintas platform, hingga optimasi sistem.',
    skills: ['Fullstack Dev', 'Problem Solver', 'Cross-Functional']
  },
  {
    initial: 'RZ',
    name: 'Randi Zakaria Putra',
    shortName: 'Randi Z.',
    role: 'Crafter / Member iCraft',
    shortRole: 'Crafter',
    photo: '/images/team/id-randi.png',
    isIdCard: true,
    bio: 'Spesialis eksekusi cepat di berbagai lini pengembangan web interaktif, arsitektur aplikasi modern, dan ekosistem produk iCraft.',
    skills: ['Web Engineering', 'UI/UX Implementation', 'System Integration']
  },
  {
    initial: 'RI',
    name: 'Rafli Irawan',
    shortName: 'Rafli I.',
    role: 'Crafter / Member iCraft',
    shortRole: 'Crafter',
    photo: '',
    isIdCard: false,
    bio: 'Bagian dari tim kreatif dan teknis iCraft Digital Service yang mendukung eksekusi berbagai produk dan ekosistem digital.',
    skills: ['Creative Tech', 'Digital Production', 'Team Collaboration']
  }
]

const team = computed<TeamMember[]>(() =>
  cmsTeam.value.length > 0 ? cmsTeam.value : defaultTeam
)

const activeMember = computed(() => team.value[activeTeamIndex.value] ?? team.value[0])

function prevTeamMember() {
  activeTeamIndex.value = (activeTeamIndex.value - 1 + team.value.length) % team.value.length
}

function nextTeamMember() {
  activeTeamIndex.value = (activeTeamIndex.value + 1) % team.value.length
}
</script>

<style scoped>
/* Top Gradient Bridge from 3D Isometric World to Ice-Blue Mist */
.gradient-bridge {
  background: linear-gradient(
    180deg,
    rgba(244, 244, 246, 0) 0%,
    rgba(218, 233, 248, 0.55) 45%,
    #d2e4f6 100%
  );
}

/* Main Atmospheric Surface inspired by Bluebird reference (at z-[2], behind 3D iCraft text z-[10]) */
.about-bg-layer {
  background: linear-gradient(
    180deg,
    #d2e4f6 0%,
    #deebf8 28%,
    #e8f1fa 65%,
    #f2f7fc 100%
  );
}

/* Ambient Diffused Blurry Aurora Orbs */
.ambient-orb {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  z-index: 1;
}

.orb-cyan {
  width: 680px;
  height: 680px;
  top: 60px;
  left: 50%;
  transform: translateX(-50%);
  background: radial-gradient(circle, rgba(0, 210, 255, 0.28) 0%, rgba(20, 114, 255, 0.12) 45%, transparent 70%);
}

.orb-azure {
  width: 600px;
  height: 600px;
  top: 280px;
  left: -180px;
  background: radial-gradient(circle, rgba(20, 114, 255, 0.18) 0%, transparent 70%);
}

.orb-frost {
  width: 650px;
  height: 650px;
  top: 180px;
  right: -200px;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.75) 0%, transparent 70%);
}

.orb-bottom {
  width: 800px;
  height: 800px;
  bottom: 0;
  left: 25%;
  background: radial-gradient(circle, rgba(56, 189, 248, 0.16) 0%, transparent 70%);
}

/* Giant Watermark Editorial Text ("ICRAFT") */
.watermark-text {
  position: absolute;
  top: 30px;
  left: 50%;
  transform: translateX(-50%);
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(5.5rem, 19vw, 17.5rem);
  font-weight: 400;
  letter-spacing: 0.08em;
  line-height: 0.85;
  color: rgba(255, 255, 255, 0.85);
  white-space: nowrap;
  z-index: 2;
  -webkit-mask-image: linear-gradient(180deg, rgba(0, 0, 0, 0.95) 0%, rgba(0, 0, 0, 0.35) 65%, transparent 100%);
  mask-image: linear-gradient(180deg, rgba(0, 0, 0, 0.95) 0%, rgba(0, 0, 0, 0.35) 65%, transparent 100%);
}

/* ═══════════════════════════════════════════════════════════════════
   CENTERPIECE: SLOWLY ROTATING 3D CRYSTAL (100% GPU-COMPOSITED, ZERO BLUR/CLIP-PATH LAG)
   ═══════════════════════════════════════════════════════════════════ */
.crystal-stage-wrapper {
  position: absolute;
  top: 20px;
  left: 50%;
  transform: translate3d(-50%, 0, 0);
  width: 460px;
  height: 520px;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 8;
  contain: layout style;
}

/* Pre-baked soft radial gradients instead of expensive CSS filter: blur() */
.crystal-halo {
  position: absolute;
  width: 460px;
  height: 460px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(0, 225, 255, 0.38) 0%,
    rgba(20, 114, 255, 0.18) 38%,
    rgba(210, 228, 246, 0) 70%
  );
}

.crystal-halo-inner {
  position: absolute;
  width: 280px;
  height: 360px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(255, 255, 255, 0.85) 0%,
    rgba(56, 189, 248, 0.35) 45%,
    rgba(210, 228, 246, 0) 72%
  );
}

.crystal-scene {
  width: 260px;
  height: 360px;
  perspective: 1000px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.crystal-rig {
  position: relative;
  width: 150px;
  height: 260px;
  transform-style: preserve-3d;
  will-change: transform;
  animation: crystalSlowOrbit 24s linear infinite;
}

@keyframes crystalSlowOrbit {
  0% {
    transform: translate3d(0, 0, 0) rotateX(-10deg) rotateY(0deg) rotateZ(3deg);
  }
  50% {
    transform: translate3d(0, -14px, 0) rotateX(8deg) rotateY(180deg) rotateZ(-3deg);
  }
  100% {
    transform: translate3d(0, 0, 0) rotateX(-10deg) rotateY(360deg) rotateZ(3deg);
  }
}

.crystal-core {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 96px;
  height: 164px;
  transform: translate3d(-50%, -50%, 0);
  border-radius: 48px;
  background: radial-gradient(
    circle,
    #ffffff 0%,
    rgba(56, 189, 248, 0.85) 42%,
    rgba(20, 114, 255, 0.45) 72%,
    transparent 100%
  );
}

/* Native GPU Quad Diamond Facets — No backdrop-filter or clip-path inside preserve-3d! */
.crystal-face {
  position: absolute;
  left: 50%;
  width: 116px;
  height: 116px;
  margin-left: -58px;
  border-radius: 14px;
  border: 1.5px solid rgba(255, 255, 255, 0.88);
  box-shadow: inset 0 0 22px rgba(255, 255, 255, 0.65);
  backface-visibility: visible;
}

/* Upper Crown Diamond Facets */
.upper-face {
  top: 18px;
}

.upper-face.face-front {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.92) 0%, rgba(56, 189, 248, 0.55) 52%, rgba(20, 114, 255, 0.68) 100%);
  transform: rotateY(0deg) translateZ(52px) rotateX(28deg) rotateZ(45deg);
}

.upper-face.face-right {
  background: linear-gradient(135deg, rgba(224, 242, 254, 0.85) 0%, rgba(14, 165, 233, 0.58) 55%, rgba(29, 78, 216, 0.72) 100%);
  transform: rotateY(90deg) translateZ(52px) rotateX(28deg) rotateZ(45deg);
}

.upper-face.face-back {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.8) 0%, rgba(59, 130, 246, 0.52) 55%, rgba(30, 64, 175, 0.7) 100%);
  transform: rotateY(180deg) translateZ(52px) rotateX(28deg) rotateZ(45deg);
}

.upper-face.face-left {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(125, 211, 252, 0.62) 50%, rgba(37, 99, 235, 0.58) 100%);
  transform: rotateY(-90deg) translateZ(52px) rotateX(28deg) rotateZ(45deg);
}

/* Lower Pavilion Diamond Facets */
.lower-face {
  top: 112px;
}

.lower-face.face-front {
  background: linear-gradient(315deg, rgba(15, 23, 42, 0.42) 0%, rgba(20, 114, 255, 0.65) 55%, rgba(186, 230, 253, 0.82) 100%);
  transform: rotateY(45deg) translateZ(52px) rotateX(-28deg) rotateZ(45deg);
}

.lower-face.face-right {
  background: linear-gradient(315deg, rgba(30, 58, 138, 0.5) 0%, rgba(2, 132, 199, 0.62) 55%, rgba(224, 242, 254, 0.78) 100%);
  transform: rotateY(135deg) translateZ(52px) rotateX(-28deg) rotateZ(45deg);
}

.lower-face.face-back {
  background: linear-gradient(315deg, rgba(30, 64, 175, 0.55) 0%, rgba(37, 99, 235, 0.58) 60%, rgba(191, 219, 254, 0.8) 100%);
  transform: rotateY(225deg) translateZ(52px) rotateX(-28deg) rotateZ(45deg);
}

.lower-face.face-left {
  background: linear-gradient(315deg, rgba(29, 78, 216, 0.48) 0%, rgba(56, 189, 248, 0.6) 55%, rgba(255, 255, 255, 0.88) 100%);
  transform: rotateY(315deg) translateZ(52px) rotateX(-28deg) rotateZ(45deg);
}

/* Equatorial Refractive Ring */
.crystal-ring {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 220px;
  height: 220px;
  border-radius: 50%;
  border: 1.5px solid rgba(255, 255, 255, 0.75);
  transform: translate3d(-50%, -50%, 0) rotateX(76deg);
}

/* Floating Satellite Crystal Shards (Pure rotated diamond quads, no clip-path) */
.crystal-shard {
  position: absolute;
  width: 24px;
  height: 24px;
  border-radius: 4px;
  border: 1px solid rgba(255, 255, 255, 0.9);
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(56, 189, 248, 0.7));
}

.shard-1 {
  top: 18px;
  left: -48px;
  transform: translateZ(55px) rotateZ(45deg) scaleY(1.4);
}

.shard-2 {
  top: 46px;
  right: -52px;
  width: 20px;
  height: 20px;
  transform: translateZ(-45px) rotateZ(45deg) scaleY(1.4);
}

.shard-3 {
  bottom: 42px;
  left: -40px;
  width: 18px;
  height: 18px;
  transform: translateZ(-60px) rotateZ(45deg) scaleY(1.4);
}

.shard-4 {
  bottom: 26px;
  right: -46px;
  transform: translateZ(65px) rotateZ(45deg) scaleY(1.4);
}

/* Soft Bottom Mist Fade over Crystal Base (Pure radial-gradient, zero filter:blur!) */
.crystal-mist-fade {
  position: absolute;
  bottom: -40px;
  left: 50%;
  transform: translate3d(-50%, 0, 0);
  width: 540px;
  height: 210px;
  background: radial-gradient(
    ellipse at center,
    rgba(214, 232, 248, 0.96) 0%,
    rgba(214, 232, 248, 0.75) 38%,
    rgba(214, 232, 248, 0) 75%
  );
  z-index: 12;
}

/* ═══════════════════════════════════════════════════════════════════
   ANTI-MAINSTREAM GLASS & CUTOUT CARD STYLES (GPU-OPTIMIZED, ZERO BACKDROP-BLUR OVER ANIMATION)
   ═══════════════════════════════════════════════════════════════════ */
.glass-tag {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.78), rgba(240, 248, 255, 0.58));
  border: 1px solid rgba(255, 255, 255, 0.9);
}

/* Cobalt Pill CTA Button with White Inner Circle Arrow */
.btn-cobalt-pill {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  padding: 8px 8px 8px 24px;
  border-radius: 999px;
  background: linear-gradient(135deg, #0072ff 0%, #0051d5 100%);
  color: #ffffff;
  font-weight: 600;
  font-size: 0.92rem;
  box-shadow:
    0 12px 28px rgba(0, 102, 255, 0.32),
    inset 0 1px 1px rgba(255, 255, 255, 0.4);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  text-decoration: none;
  border: none;
  cursor: pointer;
}

.btn-cobalt-pill:hover {
  transform: translateY(-2px);
  box-shadow: 0 16px 34px rgba(0, 102, 255, 0.42);
}

.btn-cobalt-circle {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: #ffffff;
  color: #0066ff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.25s ease;
}

/* Frosted White Pill Button */
.btn-frost-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 13px 26px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.88);
  border: 1px solid rgba(255, 255, 255, 0.98);
  color: #1e293b;
  font-weight: 600;
  font-size: 0.92rem;
  box-shadow: 0 10px 25px rgba(15, 23, 42, 0.06);
  transition: transform 0.25s ease, background 0.25s ease, box-shadow 0.25s ease;
  text-decoration: none;
  cursor: pointer;
}

.btn-frost-pill:hover {
  background: #ffffff;
  transform: translateY(-2px);
  box-shadow: 0 14px 30px rgba(20, 114, 255, 0.14);
}

/* Floating Avatar Stack Glass Pill */
.avatar-glass-pill {
  display: inline-flex;
  align-items: center;
  padding: 6px 16px 6px 8px;
  border-radius: 999px;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.72), rgba(235, 245, 255, 0.52));
  border: 1px solid rgba(255, 255, 255, 0.88);
  box-shadow: 0 12px 32px rgba(15, 40, 80, 0.07);
}

.avatar-circle {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 2px solid rgba(255, 255, 255, 0.95);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  font-weight: 700;
  font-size: 0.8rem;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
}

/* Primary Translucent Frosted Glass Card */
.glass-bento-card {
  position: relative;
  border-radius: 28px;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.68) 0%,
    rgba(228, 241, 254, 0.46) 100%
  );
  border: 1px solid rgba(255, 255, 255, 0.86);
  box-shadow:
    0 20px 44px rgba(15, 45, 90, 0.07),
    inset 0 1px 2px rgba(255, 255, 255, 0.92);
  transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
}

.glass-bento-card:hover {
  transform: translateY(-4px);
  border-color: rgba(255, 255, 255, 0.98);
  box-shadow:
    0 28px 54px rgba(20, 114, 255, 0.12),
    inset 0 1px 2px rgba(255, 255, 255, 0.98);
}

.corner-arrow-btn {
  position: absolute;
  top: 18px;
  right: 18px;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.65);
  border: 1px solid rgba(255, 255, 255, 0.9);
  color: #1e293b;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.25s ease, background 0.25s ease, color 0.25s ease;
}

.corner-arrow-btn.static-pos {
  position: static;
}

.corner-arrow-btn:hover {
  background: #ffffff;
  color: #1472FF;
  transform: scale(1.08);
}

/* 3D Glass Shield Emblem in Card 1 */
.glass-emblem-3d {
  position: relative;
  width: 84px;
  height: 98px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.emblem-inner {
  width: 72px;
  height: 86px;
  border-radius: 22px 22px 34px 34px;
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.85) 0%, rgba(56, 189, 248, 0.55) 55%, rgba(29, 78, 216, 0.72) 100%);
  border: 1.5px solid rgba(255, 255, 255, 0.95);
  box-shadow:
    0 14px 28px rgba(20, 114, 255, 0.2),
    inset 0 2px 6px rgba(255, 255, 255, 0.95);
  display: flex;
  align-items: center;
  justify-content: center;
}

.emblem-ring {
  position: absolute;
  inset: 0;
  border-radius: 26px 26px 38px 38px;
  border: 1px dashed rgba(255, 255, 255, 0.75);
  pointer-events: none;
}

/* Center Card: Anti-Mainstream Stepped Pedestal Cutout Shape (like "Integrated AI Agent" in Bluebird) */
.stepped-cutout-wrapper {
  position: relative;
  padding-top: 56px;
  transition: transform 0.3s ease;
}

.stepped-cutout-wrapper:hover {
  transform: translateY(-5px);
}

.stepped-pedestal-tab {
  position: absolute;
  top: 0;
  left: 0;
  width: 118px;
  height: 57px;
  background: rgba(255, 255, 255, 0.9);
  border-top: 1px solid rgba(255, 255, 255, 0.98);
  border-left: 1px solid rgba(255, 255, 255, 0.98);
  border-radius: 28px 28px 0 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 3;
}

.pedestal-fillet {
  position: absolute;
  bottom: 0;
  right: -31px;
  width: 32px;
  height: 32px;
  pointer-events: none;
}

.orb-3d-sphere {
  width: 52px;
  height: 52px;
  margin-top: 22px;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, #7dd3fc 0%, #0284c7 45%, #1e3a8a 90%);
  box-shadow:
    0 10px 24px rgba(2, 132, 199, 0.38),
    inset 0 3px 8px rgba(255, 255, 255, 0.85);
  position: relative;
  overflow: hidden;
}

.orb-swirl {
  position: absolute;
  inset: 4px;
  border-radius: 50%;
  border: 2px solid rgba(255, 255, 255, 0.55);
  border-bottom-color: transparent;
  transform: rotate(-25deg);
}

.stepped-notch-arrow {
  position: absolute;
  top: 12px;
  right: 10px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.78);
  border: 1px solid rgba(255, 255, 255, 0.95);
  color: #0f172a;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.25s ease, background 0.25s ease, color 0.25s ease;
  text-decoration: none;
}

.stepped-notch-arrow:hover {
  background: #1472FF;
  color: #ffffff;
}

.stepped-card-body {
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.9) 0%, rgba(244, 249, 255, 0.82) 100%);
  border: 1px solid rgba(255, 255, 255, 0.96);
  border-radius: 0 28px 28px 28px;
  padding: 36px 24px 26px 24px;
  box-shadow: 0 20px 44px rgba(15, 45, 90, 0.08);
  min-height: 190px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
}

/* Anti-Mainstream Notched Corner Card for Visi */
.notched-glass-card {
  border-radius: 32px 68px 32px 32px;
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.76) 0%, rgba(232, 243, 254, 0.52) 100%);
  border: 1px solid rgba(255, 255, 255, 0.92);
  box-shadow:
    0 20px 44px rgba(15, 45, 90, 0.06),
    inset 0 1px 2px rgba(255, 255, 255, 0.95);
}

.notched-corner-badge {
  position: absolute;
  top: 18px;
  right: 18px;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid rgba(255, 255, 255, 1);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 20px rgba(20, 114, 255, 0.14);
}

.inner-frost-tile {
  background: rgba(255, 255, 255, 0.65);
  border: 1px solid rgba(255, 255, 255, 0.88);
}

.glass-chip {
  padding: 5px 13px;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  color: #334155;
  background: rgba(255, 255, 255, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.9);
}

/* Strength Cards with Sculpted Asymmetric Corners */
.strength-glass-card {
  border-radius: 28px 12px 28px 28px;
  background: linear-gradient(155deg, rgba(255, 255, 255, 0.74) 0%, rgba(235, 245, 255, 0.5) 100%);
  border: 1px solid rgba(255, 255, 255, 0.9);
  box-shadow: 0 18px 38px rgba(15, 45, 90, 0.06);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.strength-glass-card:hover {
  transform: translateY(-6px);
  background: linear-gradient(155deg, rgba(255, 255, 255, 0.88) 0%, rgba(242, 249, 255, 0.68) 100%);
  box-shadow: 0 24px 48px rgba(20, 114, 255, 0.12);
}

.glass-icon-orb {
  background: linear-gradient(135deg, #38bdf8 0%, #1472FF 100%);
  box-shadow: 0 8px 20px rgba(20, 114, 255, 0.25), inset 0 1px 2px rgba(255, 255, 255, 0.7);
}

/* ═══════════════════════════════════════════════════════════════════
   EXPANDING PORTRAIT ACCORDION GALLERY — TIM ARSITEK & KREATOR (8 MEMBERS, ID CARD PROPORTIONS)
   ═══════════════════════════════════════════════════════════════════ */
.team-accordion-row {
  display: flex;
  gap: 12px;
  height: 516px;
  width: 100%;
  contain: layout style;
}

.team-accordion-card {
  position: relative;
  flex: 1 1 0%;
  min-width: 0;
  height: 100%;
  border-radius: 24px;
  overflow: hidden;
  cursor: pointer;
  border: 1.5px solid rgba(255, 255, 255, 0.82);
  background: #0f172a;
  box-shadow: 0 16px 36px rgba(15, 35, 75, 0.1);
  transition:
    flex 0.52s cubic-bezier(0.25, 1, 0.35, 1),
    border-color 0.3s ease,
    box-shadow 0.3s ease,
    background-color 0.3s ease;
  -webkit-user-select: none;
  user-select: none;
  will-change: flex;
}

.team-accordion-card.is-id-card {
  background: #ffffff;
}

.team-accordion-card:hover:not(.is-active) {
  border-color: rgba(20, 114, 255, 0.55);
}

/* Active flex 2.86 inside 1240px row = ~335px wide x 516px tall (exact 662:1024 ID Card aspect ratio!) */
.team-accordion-card.is-active {
  flex: 2.86 1 0%;
  border-color: rgba(255, 255, 255, 0.98);
  box-shadow:
    0 24px 52px rgba(20, 114, 255, 0.2),
    0 0 0 1px rgba(20, 114, 255, 0.16);
}

/* Fixed-width inner stage matching 662x1024 ratio (334px x 516px) so object-fit NEVER recalculates or shifts */
.team-photo-stage {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  width: 334px;
  height: 100%;
  transform: translate3d(-50%, 0, 0);
  transition: transform 0.52s cubic-bezier(0.25, 1, 0.35, 1);
  pointer-events: none;
}

/* When an ID Card is collapsed into a narrow strip, focus on the 3D character on the right (~65% X) */
.team-photo-stage.is-id-stage {
  transform: translate3d(-65%, 0, 0);
}

/* When expanded, glide smoothly to center (-50%) so the entire ID Card is visible edge-to-edge */
.team-accordion-card.is-active .team-photo-stage.is-id-stage {
  transform: translate3d(-50%, 0, 0);
}

.team-card-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(100%) contrast(1.05) brightness(0.92);
  transition: filter 0.45s ease;
}

.team-card-photo.is-id-photo {
  object-fit: contain;
  background: #ffffff;
}

.team-accordion-card.is-active .team-card-photo {
  filter: grayscale(0%) contrast(1) brightness(1);
}

/* Specific Role Badge anchored right below "Crafter" on the official ID Card template */
.team-id-role-badge {
  position: absolute;
  top: 75.2%;
  left: 6.2%;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  border-radius: 999px;
  background: rgba(20, 114, 255, 0.92);
  border: 1px solid rgba(255, 255, 255, 0.55);
  box-shadow: 0 6px 16px rgba(20, 114, 255, 0.28);
  color: #ffffff;
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  white-space: nowrap;
  opacity: 0;
  transform: translate3d(0, 4px, 0);
  transition: opacity 0.28s ease 0.08s, transform 0.28s ease 0.08s;
  pointer-events: none;
}

.team-id-role-badge.is-visible {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

/* Sleek Placeholder for Members Whose ID Card is Coming Soon */
.team-card-placeholder {
  width: 100%;
  height: 100%;
  background: radial-gradient(circle at 50% 35%, #1e3a8a 0%, #0f172a 70%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding-bottom: 40px;
  filter: grayscale(100%) brightness(0.85);
  transition: filter 0.45s ease;
}

.team-accordion-card.is-active .team-card-placeholder {
  filter: grayscale(0%) brightness(1);
}

.placeholder-glow {
  position: absolute;
  width: 220px;
  height: 220px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(56, 189, 248, 0.28) 0%, transparent 70%);
}

.placeholder-avatar-ring {
  position: relative;
  width: 88px;
  height: 88px;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(56, 189, 248, 0.25), rgba(20, 114, 255, 0.45));
  border: 2px solid rgba(255, 255, 255, 0.35);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.3), inset 0 1px 2px rgba(255, 255, 255, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
}

.placeholder-initial {
  font-size: 1.75rem;
  font-weight: 800;
  color: #ffffff;
  letter-spacing: 0.04em;
}

.placeholder-badge {
  position: relative;
  padding: 4px 12px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: rgba(186, 230, 253, 0.9);
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.team-accordion-card.is-active .placeholder-badge {
  opacity: 1;
}

.team-card-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(10, 22, 50, 0.05) 0%,
    rgba(10, 22, 50, 0.18) 54%,
    rgba(8, 20, 52, 0.92) 100%
  );
  opacity: 1;
  transition: opacity 0.38s ease, background 0.38s ease;
  pointer-events: none;
}

.team-accordion-card.is-active .team-card-overlay {
  background: linear-gradient(
    180deg,
    rgba(15, 35, 75, 0.04) 0%,
    rgba(15, 35, 75, 0.14) 52%,
    rgba(8, 26, 66, 0.9) 100%
  );
}

/* When an official ID Card is expanded, remove dark overlay completely so the white ID card shines */
.team-accordion-card.is-active.is-id-card .team-card-overlay {
  opacity: 0;
}

.team-card-topbar {
  position: absolute;
  top: 14px;
  left: 14px;
  right: 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  z-index: 3;
}

.team-number-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 34px;
  height: 26px;
  padding: 0 9px;
  border-radius: 999px;
  background: rgba(15, 28, 63, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.28);
  color: #ffffff;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  transition: opacity 0.25s ease, transform 0.25s ease, background 0.3s ease, border-color 0.3s ease;
}

.team-accordion-card.is-active .team-number-badge {
  background: linear-gradient(135deg, rgba(20, 114, 255, 0.92), rgba(0, 180, 216, 0.88));
  border-color: rgba(255, 255, 255, 0.7);
  box-shadow: 0 4px 14px rgba(20, 114, 255, 0.35);
}

/* Hide top-left number badge on active ID card so the printed iCraft PT. NIRMALA KREASI BERSAMA logo is 100% unobstructed */
.team-accordion-card.is-active.is-id-card .team-number-badge {
  opacity: 0;
  transform: scale(0.85);
  pointer-events: none;
}

.team-active-arrow {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(241, 245, 249, 0.95);
  border: 1px solid rgba(20, 114, 255, 0.2);
  color: #0f172a;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 8px 20px rgba(10, 25, 60, 0.14);
  opacity: 0;
  pointer-events: none;
  transform: scale(0.85);
  transition: opacity 0.25s ease, transform 0.25s ease, background 0.25s ease, color 0.25s ease;
}

.team-active-arrow.is-visible {
  opacity: 1;
  pointer-events: auto;
  transform: scale(1);
}

.team-active-arrow:hover {
  background: #1472FF;
  border-color: #1472FF;
  color: #ffffff;
  transform: scale(1.08);
}

.team-card-bottom {
  position: absolute;
  left: 14px;
  right: 14px;
  bottom: 18px;
  height: 82px;
  z-index: 3;
  pointer-events: none;
}

/* Fixed-width expanded meta so text never wraps/unwraps while card width transitions */
.team-expanded-meta {
  position: absolute;
  left: 6px;
  bottom: 0;
  width: 340px;
  opacity: 0;
  transform: translate3d(0, 6px, 0);
  transition: opacity 0.28s ease, transform 0.28s ease;
  pointer-events: none;
}

.team-expanded-meta.is-visible {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

.team-role-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  border-radius: 999px;
  background: rgba(20, 114, 255, 0.85);
  border: 1px solid rgba(255, 255, 255, 0.45);
  color: #ffffff;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  margin-bottom: 6px;
  white-space: nowrap;
}

.team-name-expanded {
  font-size: 1.45rem;
  font-weight: 800;
  color: #ffffff;
  line-height: 1.18;
  letter-spacing: -0.02em;
  text-shadow: 0 4px 18px rgba(0, 0, 0, 0.45);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.team-collapsed-meta {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
  opacity: 0;
  transition: opacity 0.22s ease;
  pointer-events: none;
}

.team-collapsed-meta.is-visible {
  opacity: 1;
}

.team-name-collapsed {
  font-size: 0.86rem;
  font-weight: 700;
  color: #ffffff;
  line-height: 1.2;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.5);
}

.team-role-collapsed {
  font-size: 0.68rem;
  font-weight: 600;
  color: rgba(186, 230, 253, 0.92);
  line-height: 1.25;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Synchronized Bottom Detail Bar (Fixed min-height so page layout below never shifts) */
.team-bottom-bar {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
  align-items: center;
  min-height: 76px;
}

@media (min-width: 1024px) {
  .team-bottom-bar {
    grid-template-columns: minmax(0, 1.35fr) minmax(0, 1.15fr) auto;
    gap: 32px;
  }
}

.team-bio-text {
  font-size: 0.94rem;
  color: #475569;
  line-height: 1.65;
  max-width: 500px;
}

.team-skills-label {
  display: block;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #64748b;
  margin-bottom: 10px;
}

.team-skill-pill {
  display: inline-flex;
  align-items: center;
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 0.76rem;
  font-weight: 600;
  color: #1472FF;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.85), rgba(224, 242, 254, 0.65));
  border: 1px solid rgba(20, 114, 255, 0.2);
  box-shadow: 0 4px 12px rgba(20, 114, 255, 0.06);
}

.team-nav-col {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

@media (min-width: 1024px) {
  .team-nav-col {
    justify-content: flex-end;
  }
}

.team-counter {
  font-size: 0.85rem;
  font-weight: 600;
  color: #64748b;
  font-variant-numeric: tabular-nums;
}

.team-nav-btn {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.82);
  border: 1px solid rgba(255, 255, 255, 0.96);
  color: #334155;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 8px 20px rgba(15, 40, 80, 0.07);
  transition: all 0.25s ease;
}

.team-nav-btn:hover {
  background: #1472FF;
  border-color: #1472FF;
  color: #ffffff;
  transform: translateY(-2px);
  box-shadow: 0 12px 24px rgba(20, 114, 255, 0.25);
}

@media (max-width: 900px) {
  .team-accordion-row {
    flex-direction: column;
    height: auto;
    gap: 12px;
  }

  .team-accordion-card {
    flex: none !important;
    height: 92px;
    transition: height 0.45s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease, box-shadow 0.3s ease;
  }

  .team-accordion-card.is-active {
    height: 490px;
  }

  .team-accordion-card:not(.is-active) .team-photo-stage.is-id-stage {
    left: auto;
    right: -20px;
    top: -110px;
    height: 490px;
    transform: none;
  }

  .team-accordion-card:not(.is-active) .team-card-bottom {
    top: 50%;
    bottom: auto;
    left: 72px;
    transform: translateY(-50%);
  }

  .team-accordion-card:not(.is-active) .team-card-topbar {
    top: 50%;
    left: 18px;
    right: auto;
    transform: translateY(-50%);
  }
}

.cta-glass-banner {
  border-radius: 36px;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.84) 0%, rgba(220, 238, 254, 0.68) 100%);
  border: 1px solid rgba(255, 255, 255, 0.96);
  box-shadow:
    0 24px 54px rgba(20, 114, 255, 0.09),
    inset 0 1px 2px rgba(255, 255, 255, 0.95);
}

.footer-col-title {
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #0f172a;
  margin-bottom: 16px;
}

.footer-link-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.footer-link {
  font-size: 0.85rem;
  font-weight: 500;
  color: #475569;
  text-decoration: none;
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  transition: color 0.2s ease, transform 0.2s ease;
  display: inline-block;
}

.footer-link:hover {
  color: #1472FF;
  transform: translateX(3px);
}

.footer-social-btn {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.96);
  color: #334155;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  box-shadow: 0 4px 12px rgba(15, 40, 80, 0.06);
  transition: all 0.25s ease;
}

.footer-social-btn:hover {
  background: #1472FF;
  border-color: #1472FF;
  color: #ffffff;
  transform: translateY(-2px);
  box-shadow: 0 8px 18px rgba(20, 114, 255, 0.25);
}

.footer-contact-item {
  display: flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
}

.footer-contact-icon {
  width: 34px;
  height: 34px;
  border-radius: 11px;
  background: rgba(255, 255, 255, 0.82);
  border: 1px solid rgba(255, 255, 255, 0.95);
  color: #1472FF;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 4px 10px rgba(20, 114, 255, 0.08);
  transition: background 0.25s ease, color 0.25s ease;
}

.footer-contact-item:hover .footer-contact-icon {
  background: #1472FF;
  color: #ffffff;
}

.text-gradient-blue {
  background: linear-gradient(135deg, #1472FF 0%, #00b4d8 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

@media (max-width: 768px) {
  .crystal-stage-wrapper {
    width: 300px;
    height: 340px;
    top: 0px;
  }
  .crystal-halo {
    width: 320px;
    height: 320px;
  }
  .crystal-halo-inner {
    width: 210px;
    height: 260px;
  }
  .crystal-mist-fade {
    width: 340px;
    height: 160px;
    bottom: -24px;
  }
  .crystal-scene {
    transform: scale(0.72);
  }
}
</style>
