import os

new_about = """<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Tentang Kami - iCraft</title>
    <!-- Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        :root {
            --primary: #00f0ff;
            --primary-light: #70ffff;
            --primary-dark: #1472FF;
            --bg-color: #ffffff;
            --text-dark: #0f172a;
            --text-muted: #475569;
            --glass-bg: rgba(255, 255, 255, 0.7);
            --glass-border: rgba(255, 255, 255, 1);
            --coffee-color: #f97316;
        }

        body, html {
            margin: 0;
            padding: 0;
            background-color: var(--bg-color);
            font-family: 'Inter', sans-serif;
            overflow-x: hidden;
            scroll-behavior: smooth;
            color: var(--text-dark);
        }

        /* Animated Neon Background */
        .fixed-bg {
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            z-index: -1;
            overflow: hidden;
            background-color: var(--bg-color);
        }

        .orb {
            position: absolute;
            border-radius: 50%;
            filter: blur(150px);
            opacity: 0.35;
            animation: float 20s infinite alternate;
        }

        .orb-1 { width: 500px; height: 500px; background: #1472FF; top: -150px; left: -150px; }
        .orb-2 { width: 450px; height: 450px; background: #00f0ff; bottom: -150px; right: -150px; animation-delay: -5s; }
        .orb-3 { width: 400px; height: 400px; background: #8B5CF6; top: 30%; left: 35%; animation-delay: -10s; }

        @keyframes float {
            0% { transform: translate(0, 0) scale(1); }
            100% { transform: translate(50px, 100px) scale(1.1); }
        }

        .grid-bg {
            position: absolute;
            top: -50%;
            left: -50%;
            width: 200%;
            height: 200%;
            background-image: 
                linear-gradient(to right, rgba(20, 114, 255, 0.04) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(20, 114, 255, 0.04) 1px, transparent 1px);
            background-size: 60px 60px;
            transform: rotateX(60deg) rotateZ(25deg);
            transform-origin: center;
        }

        /* Navigation */
        .nav-bar {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            padding: 20px 40px;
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
            border: 1px solid var(--glass-border);
            border-radius: 999px;
            color: var(--text-dark);
            text-decoration: none;
            font-weight: 600;
            font-family: 'Outfit', sans-serif;
            font-size: 16px;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            backdrop-filter: blur(10px);
        }

        .nav-btn:hover {
            transform: translateY(-3px);
            box-shadow: 0 8px 25px rgba(20, 114, 255, 0.15);
            color: var(--primary-dark);
        }

        /* Common Layout */
        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 24px;
            position: relative;
            z-index: 1;
        }

        section {
            padding: 100px 0;
        }

        /* Scroll Reveal */
        .reveal {
            opacity: 0;
            transform: translateY(40px);
            transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .reveal.active {
            opacity: 1;
            transform: translateY(0);
        }

        /* Typography */
        h1, h2, h3 { font-family: 'Outfit', sans-serif; }
        .gradient-text {
            background: linear-gradient(135deg, var(--primary-dark), #8B5CF6);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }

        /* HERO SECTION */
        .hero {
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            text-align: center;
            padding-top: 60px;
        }
        .hero h1 {
            font-size: 4.5rem;
            line-height: 1.1;
            margin-bottom: 24px;
            color: var(--text-dark);
        }
        .hero p {
            font-size: 1.25rem;
            color: var(--text-muted);
            max-width: 700px;
            margin: 0 auto 40px;
            line-height: 1.7;
        }

        /* VISION SECTION */
        .vision {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 60px;
            align-items: center;
        }
        .vision-text h2 {
            font-size: 2.8rem;
            margin-bottom: 20px;
        }
        .vision-text p {
            font-size: 1.1rem;
            color: var(--text-muted);
            line-height: 1.8;
            margin-bottom: 20px;
        }
        .vision-graphic {
            position: relative;
            height: 400px;
            background: rgba(255, 255, 255, 0.6);
            border: 1px solid rgba(255, 255, 255, 0.9);
            border-radius: 30px;
            box-shadow: 0 30px 60px rgba(0,0,0,0.05);
            backdrop-filter: blur(20px);
            overflow: hidden;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .vision-graphic i {
            font-size: 120px;
            background: linear-gradient(135deg, var(--primary-dark), #00f0ff);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            opacity: 0.8;
            animation: pulse-glow 3s infinite alternate;
        }
        @keyframes pulse-glow {
            0% { transform: scale(1); filter: drop-shadow(0 0 20px rgba(20,114,255,0.4)); }
            100% { transform: scale(1.05); filter: drop-shadow(0 0 40px rgba(0,240,255,0.6)); }
        }

        /* STATS SECTION */
        .stats-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 30px;
            margin-top: -30px;
        }
        .stat-card {
            background: rgba(255, 255, 255, 0.75);
            border: 1px solid rgba(255,255,255,0.9);
            border-radius: 20px;
            padding: 40px 20px;
            text-align: center;
            backdrop-filter: blur(15px);
            box-shadow: 0 15px 30px rgba(0,0,0,0.03);
            transition: transform 0.3s ease;
        }
        .stat-card:hover { transform: translateY(-10px); }
        .stat-number {
            font-size: 3rem;
            font-family: 'Outfit', sans-serif;
            font-weight: 700;
            color: var(--primary-dark);
            margin-bottom: 10px;
        }
        .stat-label {
            font-size: 1rem;
            color: var(--text-muted);
            font-weight: 500;
            text-transform: uppercase;
            letter-spacing: 1px;
        }

        /* ISO SECTION (Core Strengths) */
        .section-title { text-align: center; margin-bottom: 60px; }
        .section-title h2 { font-size: 3rem; margin-bottom: 15px; }
        .section-title p { font-size: 1.1rem; color: var(--text-muted); max-width: 600px; margin: 0 auto; }
        
        .iso-section {
            display: flex;
            justify-content: center;
            align-items: center;
            perspective: 2000px;
            padding: 40px 0 100px 0;
            overflow: visible;
        }
        .iso-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 40px;
            transform: rotateX(55deg) rotateY(0deg) rotateZ(-40deg);
            transform-style: preserve-3d;
            transition: transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        .iso-grid:hover {
            transform: rotateX(50deg) rotateY(0deg) rotateZ(-35deg) translateZ(20px);
        }
        .iso-card {
            position: relative;
            width: 280px;
            height: 260px;
            background: var(--glass-bg);
            border: 1px solid var(--glass-border);
            border-top: 1px solid rgba(255, 255, 255, 1);
            border-left: 1px solid rgba(255, 255, 255, 1);
            backdrop-filter: blur(25px);
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            text-align: center;
            padding: 30px 25px;
            transition: all 0.5s cubic-bezier(0.25, 0.8, 0.25, 1);
            transform-style: preserve-3d;
            border-radius: 24px;
            box-shadow: 0 24px 48px rgba(0, 0, 0, 0.03), 0 8px 16px rgba(0, 0, 0, 0.03);
        }

        /* Iso Swing Animations */
        @keyframes swing-1 { 0% { transform: translateZ(0px) rotateX(0deg) rotateY(0deg); } 50% { transform: translateZ(15px) rotateX(3deg) rotateY(-3deg); } 100% { transform: translateZ(0px) rotateX(0deg) rotateY(0deg); } }
        @keyframes swing-2 { 0% { transform: translateZ(40px) rotateX(0deg) rotateY(0deg); } 50% { transform: translateZ(55px) rotateX(-3deg) rotateY(3deg); } 100% { transform: translateZ(40px) rotateX(0deg) rotateY(0deg); } }
        @keyframes swing-3 { 0% { transform: translateZ(80px) rotateX(0deg) rotateY(0deg); } 50% { transform: translateZ(95px) rotateX(3deg) rotateY(-3deg); } 100% { transform: translateZ(80px) rotateX(0deg) rotateY(0deg); } }
        @keyframes swing-4 { 0% { transform: translateZ(120px) rotateX(0deg) rotateY(0deg); } 50% { transform: translateZ(135px) rotateX(-3deg) rotateY(3deg); } 100% { transform: translateZ(120px) rotateX(0deg) rotateY(0deg); } }
        .card-1 { animation: swing-1 4s infinite ease-in-out; }
        .card-2 { animation: swing-2 4.5s infinite ease-in-out; }
        .card-3 { animation: swing-3 3.8s infinite ease-in-out; }
        .card-4 { animation: swing-4 4.2s infinite ease-in-out; }
        
        @keyframes entry-iso { 0% { transform: translateZ(0px) rotateZ(0deg) rotateX(0deg); } 100% { transform: translateZ(100px) rotateZ(40deg) rotateX(-55deg); } }
        @keyframes pulse-straight { 0% { transform: translateZ(100px) rotateZ(40deg) rotateX(-55deg); } 100% { transform: translateZ(80px) rotateZ(32deg) rotateX(-45deg); } }
        .iso-card:hover { animation: entry-iso 0.6s cubic-bezier(0.25, 0.8, 0.25, 1) forwards, pulse-straight 1.5s 0.6s infinite alternate ease-in-out; background: rgba(255, 255, 255, 0.9); box-shadow: 0 32px 64px rgba(0, 0, 0, 0.04), 0 0 40px rgba(0, 240, 255, 0.15); border-color: var(--primary); z-index: 10; }
        .iso-card:hover .iso-content { transform: translateZ(20px) rotateX(0deg) rotateY(0deg); }
        .iso-icon { font-size: 2.5rem; color: var(--primary-dark); margin-bottom: 15px; }
        .iso-content h3 { font-size: 1.4rem; margin: 0 0 10px 0; }
        .iso-content p { font-size: 0.95rem; color: var(--text-muted); margin: 0; line-height: 1.5; }

        /* CTA SECTION */
        .cta-box {
            background: linear-gradient(135deg, rgba(20, 114, 255, 0.05), rgba(139, 92, 246, 0.05));
            border: 1px solid rgba(255,255,255,0.8);
            border-radius: 40px;
            padding: 80px 40px;
            text-align: center;
            backdrop-filter: blur(20px);
            box-shadow: 0 20px 40px rgba(0,0,0,0.02);
            margin-bottom: 40px;
        }
        .cta-box h2 { font-size: 3rem; margin-bottom: 20px; }
        .cta-btn {
            display: inline-block;
            margin-top: 30px;
            background: linear-gradient(90deg, var(--primary-dark), #8B5CF6);
            color: white;
            padding: 16px 36px;
            border-radius: 999px;
            font-family: 'Outfit', sans-serif;
            font-weight: 700;
            font-size: 1.1rem;
            text-decoration: none;
            box-shadow: 0 6px 0 #5B21B6, 0 15px 30px rgba(139,92,246,0.3);
            transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .cta-btn:hover {
            transform: translateY(2px);
            box-shadow: 0 4px 0 #5B21B6, 0 15px 30px rgba(139,92,246,0.4);
        }
        .cta-btn:active {
            transform: translateY(6px);
            box-shadow: 0 0px 0 #5B21B6, 0 5px 10px rgba(139,92,246,0.3);
        }

        /* FOOTER */
        footer {
            text-align: center;
            padding: 40px 20px;
            border-top: 1px solid rgba(0,0,0,0.05);
            color: var(--text-muted);
            font-size: 0.95rem;
        }

        /* Responsive */
        @media (max-width: 900px) {
            .hero h1 { font-size: 3.5rem; }
            .vision { grid-template-columns: 1fr; gap: 40px; }
            .stats-grid { grid-template-columns: repeat(2, 1fr); }
            .iso-grid { grid-template-columns: 1fr; transform: rotateX(10deg) rotateY(0deg) rotateZ(0deg); gap: 40px; }
            .iso-grid:hover { transform: rotateX(10deg) rotateY(0deg) rotateZ(0deg) translateZ(10px); }
            .iso-card { max-width: 320px; width: 100%; margin: 0 auto; }
            .card-1, .card-2, .card-3, .card-4 { transform: translateZ(0); }
        }
        @media (max-width: 600px) {
            .hero h1 { font-size: 2.5rem; }
            .stats-grid { grid-template-columns: 1fr; }
            .cta-box { padding: 60px 20px; }
            .cta-box h2 { font-size: 2.2rem; }
        }
    </style>
</head>
<body>
    <!-- Background -->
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
        
        <!-- HERO SECTION -->
        <section class="hero reveal">
            <div>
                <h1>Crafting Digital <br><span class="gradient-text">Excellence</span></h1>
                <p>Kami adalah tim ahli yang berdedikasi untuk mentransformasi ide brilian Anda menjadi solusi teknologi kelas dunia. Infrastruktur handal, desain memukau, dan eksekusi presisi.</p>
            </div>
        </section>

        <!-- VISION SECTION -->
        <section class="vision reveal">
            <div class="vision-text">
                <h2>Visi & <span class="gradient-text">Misi Kami</span></h2>
                <p>Di iCraft, kami percaya bahwa teknologi tidak seharusnya menjadi penghalang, melainkan katalis untuk inovasi. Kami mengambil alih kompleksitas server, kode, dan arsitektur, sehingga Anda bisa fokus pada apa yang paling penting: mengembangkan bisnis Anda.</p>
                <p>Kami memadukan pendekatan engineering modern dengan estetika desain tingkat tinggi untuk memastikan setiap produk yang kami rilis tidak hanya berfungsi sempurna, tapi juga memberikan pengalaman pengguna yang luar biasa.</p>
            </div>
            <div class="vision-graphic">
                <i class="fa-solid fa-cube"></i>
            </div>
        </section>

        <!-- STATS SECTION -->
        <section class="stats-grid reveal">
            <div class="stat-card">
                <div class="stat-number">99.9%</div>
                <div class="stat-label">Uptime Server</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">50+</div>
                <div class="stat-label">Klien Global</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">24/7</div>
                <div class="stat-label">Dukungan Teknis</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">100%</div>
                <div class="stat-label">Keamanan Data</div>
            </div>
        </section>

        <!-- CORE STRENGTHS -->
        <section class="reveal">
            <div class="section-title">
                <h2>Keunggulan <span class="gradient-text">Utama Kami</span></h2>
                <p>Fondasi kokoh yang membuat iCraft menjadi pilihan utama bagi ratusan perusahaan inovatif.</p>
            </div>
            <div class="iso-section">
                <div class="iso-grid">
                    <div class="iso-card card-1">
                        <div class="iso-content">
                            <i class="fa-solid fa-rocket iso-icon"></i>
                            <h3>Performa Ngebut</h3>
                            <p>Infrastruktur dioptimasi khusus untuk menjamin kestabilan dan kecepatan akses tanpa henti.</p>
                        </div>
                    </div>
                    <div class="iso-card card-2">
                        <div class="iso-content">
                            <i class="fa-solid fa-shield-halved iso-icon"></i>
                            <h3>Keamanan Terjamin</h3>
                            <p>Data dan source code aman dengan enkripsi serta backup otomatis secara berkala.</p>
                        </div>
                    </div>
                    <div class="iso-card card-3">
                        <div class="iso-content">
                            <i class="fa-solid fa-headset iso-icon"></i>
                            <h3>Support Prioritas</h3>
                            <p>Tim engineer kami siap memberikan konsultasi teknis & pendampingan kapanpun Anda butuh.</p>
                        </div>
                    </div>
                    <div class="iso-card card-4">
                        <div class="iso-content">
                            <i class="fa-solid fa-gem iso-icon"></i>
                            <h3>Kualitas Premium</h3>
                            <p>Solusi kelas industri yang dirancang secara elegan, memadukan seni dan teknologi mutakhir.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- CTA SECTION -->
        <section class="reveal">
            <div class="cta-box">
                <h2>Siap Membangun Sesuatu yang <span class="gradient-text">Luar Biasa?</span></h2>
                <p style="font-size: 1.2rem; color: var(--text-muted); max-width: 600px; margin: 0 auto;">Mari diskusikan visi Anda bersama tim spesialis kami hari ini.</p>
                <a href="contactus.html" class="cta-btn">Hubungi Kami Sekarang</a>
            </div>
        </section>

        <!-- FOOTER -->
        <footer>
            <p>&copy; 2026 iCraft Digital Solutions. Hak cipta dilindungi undang-undang.</p>
        </footer>

    </div>

    <!-- Scroll Reveal Script -->
    <script>
        function reveal() {
            var reveals = document.querySelectorAll(".reveal");
            for (var i = 0; i < reveals.length; i++) {
                var windowHeight = window.innerHeight;
                var elementTop = reveals[i].getBoundingClientRect().top;
                var elementVisible = 100;
                
                if (elementTop < windowHeight - elementVisible) {
                    reveals[i].classList.add("active");
                }
            }
        }
        
        window.addEventListener("scroll", reveal);
        // Trigger once on load
        setTimeout(reveal, 100);
    </script>
</body>
</html>
"""

with open('/Users/icad/pricelist/about.html', 'w') as f:
    f.write(new_about)

print("Redesigned about.html successfully.")
