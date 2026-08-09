import os

new_html = r"""<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Tentang Kami - iCraft</title>
    <!-- Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700;800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        :root {
            --primary: #00f0ff;
            --primary-dark: #1472FF;
            --secondary: #8B5CF6;
            --accent-pink: #EC4899;
            --accent-orange: #F59E0B;
            --bg-color: #0f172a; /* Changed to dark mode for vibrant neon colors */
            --text-light: #f8fafc;
            --text-muted: #94a3b8;
            --glass-bg: rgba(30, 41, 59, 0.6);
            --glass-border: rgba(255, 255, 255, 0.1);
        }

        body, html {
            margin: 0;
            padding: 0;
            background-color: var(--bg-color);
            font-family: 'Inter', sans-serif;
            overflow-x: hidden;
            scroll-behavior: smooth;
            color: var(--text-light);
        }

        /* Mouse Tracking Neon Orbs */
        .fixed-bg {
            position: fixed;
            top: 0; left: 0; width: 100vw; height: 100vh;
            z-index: -1; overflow: hidden;
            background: #020617;
        }
        .orb {
            position: absolute;
            border-radius: 50%;
            filter: blur(140px);
            opacity: 0.45;
            transition: transform 0.8s cubic-bezier(0.1, 0.8, 0.1, 1); /* For mouse tracking */
        }
        .orb-1 { width: 50vw; height: 50vw; background: var(--primary-dark); top: -20%; left: -10%; }
        .orb-2 { width: 40vw; height: 40vw; background: var(--secondary); bottom: -10%; right: -10%; }
        .orb-3 { width: 30vw; height: 30vw; background: var(--accent-pink); top: 40%; left: 40%; }
        
        .grid-bg {
            position: absolute; top: -50%; left: -50%; width: 200%; height: 200%;
            background-image: linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
                              linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
            background-size: 50px 50px;
            transform: rotateX(60deg) rotateZ(25deg);
            transform-origin: center;
        }

        /* Navigation */
        .nav-bar {
            position: fixed; top: 0; left: 0; width: 100%; padding: 20px 40px; box-sizing: border-box; z-index: 1000;
        }
        .nav-btn {
            display: inline-flex; align-items: center; gap: 10px; padding: 12px 24px;
            background: rgba(255, 255, 255, 0.1); border: 1px solid rgba(255,255,255,0.2);
            border-radius: 999px; color: white; text-decoration: none; font-weight: 600; font-family: 'Outfit', sans-serif;
            backdrop-filter: blur(10px); transition: all 0.3s ease;
        }
        .nav-btn:hover { background: rgba(255, 255, 255, 0.2); transform: translateX(-5px); }

        /* Typography */
        h1, h2, h3 { font-family: 'Outfit', sans-serif; margin: 0; }
        .gradient-text {
            background: linear-gradient(135deg, var(--primary), var(--accent-pink));
            -webkit-background-clip: text; -webkit-text-fill-color: transparent;
        }
        .gradient-text-2 {
            background: linear-gradient(135deg, var(--accent-orange), #fbbf24);
            -webkit-background-clip: text; -webkit-text-fill-color: transparent;
        }

        /* Container */
        .container { max-width: 1200px; margin: 0 auto; padding: 0 24px; position: relative; z-index: 1; }
        section { padding: 120px 0; }

        /* HERO SECTION */
        .hero { min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; }
        .hero-badge { display: inline-block; padding: 8px 16px; background: rgba(0, 240, 255, 0.1); border: 1px solid rgba(0, 240, 255, 0.3); border-radius: 999px; color: var(--primary); font-weight: 600; margin-bottom: 24px; font-size: 0.9rem; letter-spacing: 1px; }
        .hero h1 { font-size: 5.5rem; line-height: 1.1; margin-bottom: 30px; text-shadow: 0 0 40px rgba(0, 240, 255, 0.3); }
        .hero p { font-size: 1.3rem; color: var(--text-muted); max-width: 700px; line-height: 1.8; margin-bottom: 40px; }

        /* BENTO BOX (Visi & Misi) */
        .section-header { text-align: center; margin-bottom: 60px; }
        .section-header h2 { font-size: 3.5rem; margin-bottom: 15px; }
        .section-header p { font-size: 1.1rem; color: var(--text-muted); max-width: 600px; margin: 0 auto; }
        
        .bento-grid {
            display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px;
        }
        .bento-card {
            background: var(--glass-bg); border: 1px solid var(--glass-border); border-radius: 30px; padding: 40px;
            backdrop-filter: blur(20px); position: relative; overflow: hidden;
            transition: all 0.3s ease; transform-style: preserve-3d;
        }
        .bento-card::before {
            content: ''; position: absolute; top: 0; left: 0; width: 100%; height: 100%;
            background: radial-gradient(circle at top right, var(--glow-color, rgba(255,255,255,0.1)), transparent 70%);
            opacity: 0.5; z-index: 0; transition: opacity 0.3s ease;
        }
        .bento-card:hover { border-color: var(--glow-color); box-shadow: 0 20px 40px rgba(0,0,0,0.4), 0 0 30px var(--glow-color-dim); }
        .bento-card:hover::before { opacity: 1; }
        .bento-content { position: relative; z-index: 1; transform: translateZ(30px); }
        .bento-icon { font-size: 3rem; margin-bottom: 20px; display: inline-block; }
        .bento-card h3 { font-size: 1.8rem; margin-bottom: 15px; }
        .bento-card p { color: var(--text-muted); line-height: 1.6; }
        
        .bento-large { grid-column: span 2; --glow-color: rgba(20, 114, 255, 0.4); --glow-color-dim: rgba(20, 114, 255, 0.1); }
        .bento-tall { grid-row: span 2; --glow-color: rgba(236, 72, 153, 0.4); --glow-color-dim: rgba(236, 72, 153, 0.1); }
        .bento-small-1 { --glow-color: rgba(245, 158, 11, 0.4); --glow-color-dim: rgba(245, 158, 11, 0.1); }
        .bento-small-2 { --glow-color: rgba(139, 92, 246, 0.4); --glow-color-dim: rgba(139, 92, 246, 0.1); }

        /* ANIMATED STATS */
        .stats-wrapper {
            background: linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.01));
            border-radius: 40px; padding: 60px 40px; border: 1px solid rgba(255,255,255,0.05);
            display: flex; justify-content: space-around; flex-wrap: wrap; gap: 40px;
            box-shadow: inset 0 0 40px rgba(255,255,255,0.02);
        }
        .stat-item { text-align: center; }
        .stat-number { font-size: 4rem; font-family: 'Outfit', sans-serif; font-weight: 800; color: white; text-shadow: 0 0 20px rgba(255,255,255,0.2); margin-bottom: 10px; display: flex; align-items: center; justify-content: center; }
        .stat-label { font-size: 1.1rem; color: var(--accent-pink); font-weight: 600; text-transform: uppercase; letter-spacing: 2px; }

        /* INTERACTIVE TIMELINE */
        .timeline { position: relative; max-width: 800px; margin: 80px auto 0; padding: 40px 0; }
        .timeline::before {
            content: ''; position: absolute; top: 0; left: 50%; transform: translateX(-50%);
            width: 4px; height: 100%; background: rgba(255,255,255,0.1); border-radius: 4px;
        }
        .timeline-progress {
            position: absolute; top: 0; left: 50%; transform: translateX(-50%);
            width: 4px; height: 0%; background: linear-gradient(to bottom, var(--primary), var(--accent-pink));
            border-radius: 4px; transition: height 0.2s ease-out; box-shadow: 0 0 20px var(--primary);
        }
        .timeline-item {
            position: relative; width: 50%; padding: 20px 40px; box-sizing: border-box;
            opacity: 0; transform: translateY(40px); transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .timeline-item.active { opacity: 1; transform: translateY(0); }
        .timeline-item:nth-child(odd) { left: 0; text-align: right; }
        .timeline-item:nth-child(even) { left: 50%; text-align: left; }
        
        .timeline-dot {
            position: absolute; top: 30px; width: 20px; height: 20px; border-radius: 50%;
            background: var(--bg-color); border: 4px solid var(--text-muted); z-index: 2; transition: all 0.4s ease;
        }
        .timeline-item.active .timeline-dot { border-color: var(--primary); box-shadow: 0 0 15px var(--primary); background: white; }
        .timeline-item:nth-child(odd) .timeline-dot { right: -10px; }
        .timeline-item:nth-child(even) .timeline-dot { left: -10px; }
        
        .timeline-content {
            background: var(--glass-bg); padding: 30px; border-radius: 20px; border: 1px solid var(--glass-border);
            backdrop-filter: blur(10px); transition: transform 0.3s ease;
        }
        .timeline-content:hover { transform: translateY(-5px); border-color: rgba(255,255,255,0.3); }
        .timeline-year { font-size: 1.5rem; font-weight: 700; color: var(--primary); margin-bottom: 10px; font-family: 'Outfit'; }
        .timeline-title { font-size: 1.2rem; margin-bottom: 10px; color: white; }

        /* ISO CORE STRENGTHS */
        .iso-section { display: flex; justify-content: center; align-items: center; perspective: 2000px; padding: 40px 0 100px 0; }
        .iso-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 40px; transform: rotateX(55deg) rotateY(0deg) rotateZ(-40deg); transform-style: preserve-3d; transition: transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
        .iso-grid:hover { transform: rotateX(50deg) rotateY(0deg) rotateZ(-35deg) translateZ(20px); }
        .iso-card { position: relative; width: 280px; height: 260px; background: rgba(30,41,59,0.8); border: 1px solid rgba(255,255,255,0.1); border-top: 1px solid rgba(255, 255, 255, 0.3); border-left: 1px solid rgba(255, 255, 255, 0.3); backdrop-filter: blur(25px); display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; padding: 30px 25px; transition: all 0.5s cubic-bezier(0.25, 0.8, 0.25, 1); transform-style: preserve-3d; border-radius: 24px; box-shadow: 0 24px 48px rgba(0, 0, 0, 0.5); }
        
        .card-1 { --iso-color: var(--primary); }
        .card-2 { --iso-color: var(--accent-pink); }
        .card-3 { --iso-color: var(--accent-orange); }
        .card-4 { --iso-color: var(--secondary); }

        .iso-card:hover { background: rgba(30,41,59,0.95); box-shadow: 0 32px 64px rgba(0,0,0,0.6), 0 0 40px var(--iso-color); border-color: var(--iso-color); z-index: 10; }
        .iso-card:hover .iso-content { transform: translateZ(20px); }
        .iso-icon { font-size: 3rem; color: var(--iso-color); margin-bottom: 15px; filter: drop-shadow(0 0 10px var(--iso-color)); }
        .iso-content h3 { font-size: 1.4rem; margin: 0 0 10px 0; color: white; }
        .iso-content p { font-size: 0.95rem; color: var(--text-muted); margin: 0; line-height: 1.5; }
        
        @keyframes swing-1 { 0% { transform: translateZ(0px) rotateX(0deg) rotateY(0deg); } 50% { transform: translateZ(15px) rotateX(3deg) rotateY(-3deg); } 100% { transform: translateZ(0px) rotateX(0deg) rotateY(0deg); } }
        .card-1 { animation: swing-1 4s infinite ease-in-out; }
        .card-2 { animation: swing-1 4.5s infinite ease-in-out; animation-delay: -1s; }
        .card-3 { animation: swing-1 3.8s infinite ease-in-out; animation-delay: -2s; }
        .card-4 { animation: swing-1 4.2s infinite ease-in-out; animation-delay: -3s; }

        /* THE CRAFTERS (TEAM) */
        .team-grid { display: flex; gap: 30px; justify-content: center; flex-wrap: wrap; }
        .team-card { width: 250px; background: var(--glass-bg); border: 1px solid var(--glass-border); border-radius: 30px; padding: 30px 20px; text-align: center; backdrop-filter: blur(10px); transition: all 0.3s ease; }
        .team-card:hover { transform: translateY(-10px); border-color: rgba(255,255,255,0.3); background: rgba(255,255,255,0.05); }
        .team-avatar { width: 100px; height: 100px; border-radius: 50%; background: linear-gradient(135deg, var(--primary), var(--secondary)); margin: 0 auto 20px; padding: 3px; }
        .team-avatar-inner { width: 100%; height: 100%; background: #1e293b; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 2.5rem; color: white; }
        .team-card h3 { font-size: 1.3rem; margin-bottom: 5px; color: white; }
        .team-card p { font-size: 0.9rem; color: var(--primary); font-weight: 600; margin-bottom: 15px; }

        /* CTA */
        .cta-box {
            background: linear-gradient(135deg, rgba(20, 114, 255, 0.1), rgba(236, 72, 153, 0.1));
            border: 1px solid rgba(255,255,255,0.2); border-radius: 40px; padding: 80px 40px; text-align: center;
            backdrop-filter: blur(20px); box-shadow: 0 0 80px rgba(236,72,153,0.1); position: relative; overflow: hidden;
        }
        .cta-box::after { content: ''; position: absolute; top: -50%; left: -50%; width: 200%; height: 200%; background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 60%); transform: scale(0); transition: transform 0.6s ease; }
        .cta-box:hover::after { transform: scale(1); }
        .cta-btn {
            display: inline-block; margin-top: 30px; background: linear-gradient(90deg, var(--primary), var(--secondary));
            color: white; padding: 18px 40px; border-radius: 999px; font-family: 'Outfit', sans-serif; font-weight: 700;
            font-size: 1.2rem; text-decoration: none; box-shadow: 0 0 20px rgba(0,240,255,0.4); transition: all 0.3s ease;
            position: relative; z-index: 2; border: 2px solid transparent;
        }
        .cta-btn:hover { transform: scale(1.05); box-shadow: 0 0 40px rgba(0,240,255,0.6); }

        footer { text-align: center; padding: 40px 20px; border-top: 1px solid rgba(255,255,255,0.05); color: var(--text-muted); font-size: 0.95rem; margin-top: 60px; }

        /* Reveal Utils */
        .reveal { opacity: 0; transform: translateY(40px); transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1); }
        .reveal.active { opacity: 1; transform: translateY(0); }

        @media (max-width: 900px) {
            .hero h1 { font-size: 3.5rem; }
            .bento-grid { grid-template-columns: 1fr; }
            .bento-large, .bento-tall, .bento-small-1, .bento-small-2 { grid-column: span 1; grid-row: span 1; }
            .timeline::before, .timeline-progress { left: 30px; }
            .timeline-item { width: 100%; padding-left: 80px; padding-right: 20px; text-align: left !important; }
            .timeline-item:nth-child(odd), .timeline-item:nth-child(even) { left: 0; }
            .timeline-item:nth-child(odd) .timeline-dot, .timeline-item:nth-child(even) .timeline-dot { left: 20px; right: auto; }
            .iso-grid { grid-template-columns: 1fr; transform: rotateX(10deg); gap: 40px; }
            .iso-grid:hover { transform: rotateX(10deg) translateZ(10px); }
        }
    </style>
</head>
<body>
    <!-- Dynamic Background -->
    <div class="fixed-bg">
        <div class="orb orb-1"></div>
        <div class="orb orb-2"></div>
        <div class="orb orb-3"></div>
        <div class="grid-bg"></div>
    </div>

    <!-- Navigation -->
    <div class="nav-bar">
        <a href="index.html" class="nav-btn">
            <i class="fa-solid fa-arrow-left"></i> Kembali
        </a>
    </div>

    <div class="container">
        
        <!-- HERO -->
        <section class="hero reveal">
            <div class="hero-badge"><i class="fa-solid fa-bolt"></i> DIGITAL EXCELLENCE</div>
            <h1>Menembus Batas <br><span class="gradient-text">Kreativitas & Teknologi</span></h1>
            <p>Kami merancang dan mengembangkan ekosistem digital kelas enterprise. Melampaui standar estetika dengan performa infrastruktur tanpa kompromi.</p>
        </section>

        <!-- BENTO BOX VISION & MISSION -->
        <section>
            <div class="section-header reveal">
                <h2>Visi & <span class="gradient-text-2">Misi Kami</span></h2>
                <p>DNA inovasi yang mendorong kami menciptakan mahakarya digital.</p>
            </div>
            <div class="bento-grid">
                <!-- Large Vision Box -->
                <div class="bento-card bento-large 3d-tilt reveal">
                    <div class="bento-content">
                        <i class="fa-solid fa-eye bento-icon" style="color: var(--primary);"></i>
                        <h3>Visi Masa Depan</h3>
                        <p>Menjadi arsitek utama peradaban digital modern. Kami meyakini bahwa teknologi bukan sekadar alat, melainkan medium seni untuk memecahkan kompleksitas bisnis skala global dengan keanggunan dan kecepatan.</p>
                    </div>
                </div>
                <!-- Tall Mission Box -->
                <div class="bento-card bento-tall 3d-tilt reveal" style="transition-delay: 0.1s;">
                    <div class="bento-content">
                        <i class="fa-solid fa-rocket bento-icon" style="color: var(--accent-pink);"></i>
                        <h3>Misi Penggerak</h3>
                        <p>Memberdayakan perusahaan inovatif melalui otomasi infrastruktur cerdas, keamanan militer-grade, dan arsitektur desain yang begitu presisi sehingga Anda bisa fokus murni pada pertumbuhan bisnis tanpa friksi teknis.</p>
                    </div>
                </div>
                <!-- Small Box 1 -->
                <div class="bento-card bento-small-1 3d-tilt reveal" style="transition-delay: 0.2s;">
                    <div class="bento-content">
                        <i class="fa-solid fa-shield-halved bento-icon" style="color: var(--accent-orange);"></i>
                        <h3>Zero Compromise</h3>
                        <p>Tidak ada celah untuk kegagalan dalam protokol keamanan kami.</p>
                    </div>
                </div>
                <!-- Small Box 2 -->
                <div class="bento-card bento-small-2 3d-tilt reveal" style="transition-delay: 0.3s;">
                    <div class="bento-content">
                        <i class="fa-solid fa-heart bento-icon" style="color: var(--secondary);"></i>
                        <h3>Crafted with Passion</h3>
                        <p>Setiap baris kode ditulis dengan presisi tingkat tinggi.</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- ANIMATED STATS -->
        <section>
            <div class="stats-wrapper reveal">
                <div class="stat-item">
                    <div class="stat-number"><span class="counter" data-target="99.9">0</span>%</div>
                    <div class="stat-label">Uptime Server</div>
                </div>
                <div class="stat-item">
                    <div class="stat-number"><span class="counter" data-target="150">0</span>+</div>
                    <div class="stat-label">Proyek Selesai</div>
                </div>
                <div class="stat-item">
                    <div class="stat-number"><span class="counter" data-target="24">0</span>/7</div>
                    <div class="stat-label">Dukungan Teknis</div>
                </div>
                <div class="stat-item">
                    <div class="stat-number"><span class="counter" data-target="10">0</span>M+</div>
                    <div class="stat-label">Baris Kode</div>
                </div>
            </div>
        </section>

        <!-- INTERACTIVE TIMELINE -->
        <section>
            <div class="section-header reveal">
                <h2>Jejak <span class="gradient-text">Langkah</span></h2>
                <p>Evolusi kami dalam membangun ekosistem digital tanpa batas.</p>
            </div>
            <div class="timeline" id="timeline">
                <div class="timeline-progress" id="timeline-progress"></div>
                
                <div class="timeline-item reveal-timeline">
                    <div class="timeline-dot"></div>
                    <div class="timeline-content">
                        <div class="timeline-year">2023</div>
                        <h3 class="timeline-title">Awal Mula Sebuah Ide</h3>
                        <p style="color: var(--text-muted); font-size: 0.95rem; margin:0;">Didirikan oleh sekelompok visioner yang lelah dengan infrastruktur web yang kaku. iCraft lahir dari sebuah garasi digital.</p>
                    </div>
                </div>
                
                <div class="timeline-item reveal-timeline">
                    <div class="timeline-dot"></div>
                    <div class="timeline-content">
                        <div class="timeline-year">2024</div>
                        <h3 class="timeline-title">Ekspansi Teknologi Inti</h3>
                        <p style="color: var(--text-muted); font-size: 0.95rem; margin:0;">Peluncuran iCraft Core Architecture. Memungkinkan skalabilitas server jutaan trafik tanpa hambatan berarti.</p>
                    </div>
                </div>
                
                <div class="timeline-item reveal-timeline">
                    <div class="timeline-dot"></div>
                    <div class="timeline-content">
                        <div class="timeline-year">2025</div>
                        <h3 class="timeline-title">Penghargaan Global</h3>
                        <p style="color: var(--text-muted); font-size: 0.95rem; margin:0;">Diakui sebagai "The Best Innovative Tech Solutions" oleh dewan digital internasional.</p>
                    </div>
                </div>
                
                <div class="timeline-item reveal-timeline">
                    <div class="timeline-dot"></div>
                    <div class="timeline-content">
                        <div class="timeline-year">Sekarang</div>
                        <h3 class="timeline-title">Membentuk Masa Depan</h3>
                        <p style="color: var(--text-muted); font-size: 0.95rem; margin:0;">Berkomitmen terus menghadirkan karya-karya revolusioner yang memecah batas kemungkinan web modern.</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- CORE STRENGTHS (Isometric) -->
        <section class="reveal">
            <div class="section-header">
                <h2>Fondasi <span class="gradient-text-2">Kekuatan</span></h2>
                <p>Arsitektur kokoh yang melindungi dan mempercepat bisnis Anda.</p>
            </div>
            <div class="iso-section">
                <div class="iso-grid">
                    <div class="iso-card card-1">
                        <div class="iso-content">
                            <i class="fa-solid fa-gauge-high iso-icon"></i>
                            <h3>Kecepatan Cahaya</h3>
                            <p>Beban muat dalam hitungan milidetik berkat optimasi server level mesin.</p>
                        </div>
                    </div>
                    <div class="iso-card card-2">
                        <div class="iso-content">
                            <i class="fa-solid fa-lock iso-icon"></i>
                            <h3>Benteng Baja</h3>
                            <p>Enkripsi end-to-end dengan firewall adaptif yang menghalau ancaman secara real-time.</p>
                        </div>
                    </div>
                    <div class="iso-card card-3">
                        <div class="iso-content">
                            <i class="fa-solid fa-wand-magic-sparkles iso-icon"></i>
                            <h3>Estetika Magis</h3>
                            <p>UI/UX yang dirancang tidak hanya untuk digunakan, tapi untuk dirasakan.</p>
                        </div>
                    </div>
                    <div class="iso-card card-4">
                        <div class="iso-content">
                            <i class="fa-solid fa-code-branch iso-icon"></i>
                            <h3>Skalabilitas Elastis</h3>
                            <p>Otomatis mengalokasikan sumber daya saat trafik bisnis Anda meroket tiba-tiba.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- MEET THE CRAFTERS -->
        <section class="reveal">
            <div class="section-header">
                <h2>Meet the <span class="gradient-text">Crafters</span></h2>
                <p>Para arsitek di balik tirai kode iCraft.</p>
            </div>
            <div class="team-grid">
                <div class="team-card">
                    <div class="team-avatar"><div class="team-avatar-inner"><i class="fa-solid fa-user-astronaut"></i></div></div>
                    <h3>Irsyaad</h3>
                    <p>Chief Technical Officer</p>
                    <div style="color: var(--text-muted); font-size: 0.85rem;">Maestro infrastruktur server dengan pengalaman menundukkan ribuan bug.</div>
                </div>
                <div class="team-card">
                    <div class="team-avatar" style="background: linear-gradient(135deg, var(--accent-pink), var(--accent-orange));"><div class="team-avatar-inner"><i class="fa-solid fa-user-ninja"></i></div></div>
                    <h3>Alex</h3>
                    <p>Lead UI/UX Architect</p>
                    <div style="color: var(--text-muted); font-size: 0.85rem;">Seniman piksel yang mengubah kerumitan menjadi antarmuka yang sangat anggun.</div>
                </div>
                <div class="team-card">
                    <div class="team-avatar" style="background: linear-gradient(135deg, var(--secondary), var(--primary));"><div class="team-avatar-inner"><i class="fa-solid fa-user-secret"></i></div></div>
                    <h3>Sarah</h3>
                    <p>Security Commander</p>
                    <div style="color: var(--text-muted); font-size: 0.85rem;">Penjaga gerbang utama. Memastikan tidak ada celah sekecil apapun di sistem klien.</div>
                </div>
            </div>
        </section>

        <!-- CTA -->
        <section class="reveal">
            <div class="cta-box">
                <h2>Jadilah Bagian dari <span class="gradient-text">Revolusi Digital</span></h2>
                <p style="font-size: 1.2rem; color: var(--text-muted); max-width: 600px; margin: 0 auto;">Hentikan kompromi. Mulai bangun ide spektakuler Anda bersama kami hari ini.</p>
                <a href="contactus.html" class="cta-btn">Mulai Proyek Sekarang <i class="fa-solid fa-arrow-right" style="margin-left: 8px;"></i></a>
            </div>
        </section>

        <footer>
            <p>&copy; 2026 iCraft Digital Solutions. Engineered with perfection.</p>
        </footer>

    </div>

    <!-- Scripts for Interactivity -->
    <script>
        // 1. Scroll Reveal General
        function revealGeneral() {
            var reveals = document.querySelectorAll(".reveal");
            var windowHeight = window.innerHeight;
            for (var i = 0; i < reveals.length; i++) {
                var elementTop = reveals[i].getBoundingClientRect().top;
                if (elementTop < windowHeight - 100) {
                    reveals[i].classList.add("active");
                }
            }
        }
        window.addEventListener("scroll", revealGeneral);
        setTimeout(revealGeneral, 100);

        // 2. Animated Counters
        const counters = document.querySelectorAll('.counter');
        let hasCounted = false;
        function updateCounters() {
            if(hasCounted) return;
            const statsSection = document.querySelector('.stats-wrapper');
            if(!statsSection) return;
            const rect = statsSection.getBoundingClientRect();
            if(rect.top < window.innerHeight - 50) {
                hasCounted = true;
                counters.forEach(counter => {
                    const target = +counter.getAttribute('data-target');
                    const isFloat = counter.getAttribute('data-target').includes('.');
                    const duration = 2000; // ms
                    const steps = 60;
                    const stepTime = duration / steps;
                    let current = 0;
                    
                    const timer = setInterval(() => {
                        current += target / steps;
                        if(current >= target) {
                            counter.innerText = target;
                            clearInterval(timer);
                        } else {
                            counter.innerText = isFloat ? current.toFixed(1) : Math.floor(current);
                        }
                    }, stepTime);
                });
            }
        }
        window.addEventListener("scroll", updateCounters);

        // 3. Interactive Timeline Line
        function updateTimeline() {
            const timeline = document.getElementById('timeline');
            const progress = document.getElementById('timeline-progress');
            const items = document.querySelectorAll('.timeline-item');
            if(!timeline) return;
            
            const rect = timeline.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            
            // Calculate how much of timeline is visible
            if(rect.top < windowHeight / 2) {
                let scrollPercentage = (windowHeight / 2 - rect.top) / rect.height * 100;
                scrollPercentage = Math.max(0, Math.min(100, scrollPercentage));
                progress.style.height = scrollPercentage + '%';
            }
            
            // Reveal timeline items based on line progress
            items.forEach(item => {
                const itemRect = item.getBoundingClientRect();
                if(itemRect.top + 50 < windowHeight / 2 + (window.scrollY - window.scrollY)) { // Simplification: if it passes middle of screen
                    item.classList.add('active');
                }
            });
        }
        window.addEventListener("scroll", updateTimeline);

        // 4. Bento Box 3D Tilt Effect
        const tiltCards = document.querySelectorAll('.3d-tilt');
        tiltCards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const tiltX = (y - centerY) / centerY * 10; // Max 10 deg
                const tiltY = (centerX - x) / centerX * 10;
                
                card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
            });
        });

        // 5. Mouse Tracking Background Orbs
        const orbs = document.querySelectorAll('.orb');
        window.addEventListener('mousemove', (e) => {
            const mouseX = e.clientX / window.innerWidth - 0.5;
            const mouseY = e.clientY / window.innerHeight - 0.5;
            
            orbs.forEach((orb, index) => {
                const speed = (index + 1) * 30; // Different speed for parallax
                orb.style.transform = `translate(${mouseX * speed}px, ${mouseY * speed}px)`;
            });
        });
    </script>
</body>
</html>
"""

with open('/Users/icad/pricelist/about.html', 'w') as f:
    f.write(new_html)

print("Redesigned rich about.html successfully.")
