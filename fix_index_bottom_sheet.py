import re

with open('/Users/icad/pricelist/index.html', 'r') as f:
    content = f.read()

# 1. Update the link for Our Client
content = content.replace(
    '<a href="ourclient.html" class="menu-item" style="top: 20px; right: -100px; --rz: -14deg;">',
    '<a href="#" onclick="openOurClients(event)" class="menu-item" style="top: 20px; right: -100px; --rz: -14deg;">'
)

# 2. Inject CSS
css_to_inject = '''
        /* --- OUR CLIENTS IN-PAGE BOTTOM SHEET --- */
        #ourClientSheetOverlay {
            position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
            background: rgba(0,0,0,0.4); backdrop-filter: blur(5px); -webkit-backdrop-filter: blur(5px);
            z-index: 1000; opacity: 0; pointer-events: none; transition: opacity 0.4s ease;
        }
        #ourClientSheetOverlay.active { opacity: 1; pointer-events: auto; }

        #ourClientSheet {
            position: fixed; bottom: 0; left: 50%; transform: translateX(-50%) translateY(100%);
            width: 100%; max-width: 1100px; max-height: 85vh; overflow-y: auto;
            background: #ffffff;
            border-radius: 40px 40px 0 0;
            padding: 30px 40px 60px; box-sizing: border-box;
            box-shadow: 0 -20px 50px rgba(0, 0, 0, 0.1);
            z-index: 1001; transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
            font-family: 'Inter', sans-serif;
        }
        #ourClientSheet.active { transform: translateX(-50%) translateY(0); }
        #ourClientSheet::-webkit-scrollbar { width: 6px; }
        #ourClientSheet::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.15); border-radius: 4px; }

        .sheet-drag-handle { width: 50px; height: 5px; background: #e2e8f0; border-radius: 10px; margin: 0 auto 30px; cursor: pointer; transition: background 0.3s; }
        .sheet-drag-handle:hover { background: #cbd5e1; }
        .sheet-header-box { text-align: center; margin-bottom: 40px; }
        .sheet-header-box h2 { font-family: 'Outfit', sans-serif; font-size: 2.5rem; color: #0f172a; margin: 0 0 10px; }
        .sheet-header-box p { font-size: 1.05rem; color: #64748b; max-width: 600px; margin: 0 auto; line-height: 1.6; }

        /* Marquee / Logos */
        .sheet-marquee { display: flex; overflow: hidden; gap: 40px; padding: 20px 0; margin-bottom: 50px; mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent); -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent); }
        .sheet-marquee-inner { display: flex; gap: 40px; animation: scroll-left 25s linear infinite; }
        @keyframes scroll-left { 0% { transform: translateX(0); } 100% { transform: translateX(calc(-50% - 20px)); } }
        .sheet-logo-item { display: flex; align-items: center; gap: 12px; font-family: 'Outfit', sans-serif; font-size: 1.4rem; font-weight: 600; color: #cbd5e1; transition: all 0.3s ease; }
        .sheet-logo-item i { font-size: 2rem; }
        .sheet-logo-item:hover { color: #1472FF; transform: scale(1.05); }

        /* Bento Cards */
        .sheet-bento { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; }
        .sheet-card { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 20px; padding: 30px; display: flex; flex-direction: column; justify-content: space-between; transition: all 0.3s ease; }
        .sheet-card:hover { transform: translateY(-5px); box-shadow: 0 15px 30px rgba(0,0,0,0.04); border-color: #cbd5e1; background: #ffffff; }
        .sheet-card.large { grid-column: span 2; }
        .sheet-quote-icon { font-size: 1.5rem; color: #1472FF; opacity: 0.3; margin-bottom: 15px; }
        .sheet-review { font-size: 1.05rem; color: #334155; line-height: 1.7; font-style: normal; font-weight: 500; margin-bottom: 25px; }
        .sheet-author { display: flex; align-items: center; gap: 15px; }
        .sheet-avatar { width: 45px; height: 45px; border-radius: 50%; background: #eff6ff; display: flex; align-items: center; justify-content: center; font-size: 1.2rem; color: #1472FF; font-weight: 700; font-family: 'Outfit', sans-serif; }
        .sheet-author-info h4 { margin: 0 0 3px; font-family: 'Outfit', sans-serif; font-size: 1.1rem; color: #0f172a; }
        .sheet-author-info p { margin: 0; font-size: 0.85rem; color: #64748b; }
        @media (max-width: 768px) { .sheet-bento { grid-template-columns: 1fr; } .sheet-card.large { grid-column: span 1; } }
    </style>
'''
content = content.replace('    </style>', css_to_inject)

# 3. Inject HTML and JS at bottom before </body>
html_to_inject = '''
    <!-- OUR CLIENTS IN-PAGE BOTTOM SHEET -->
    <div id="ourClientSheetOverlay" onclick="closeOurClients()"></div>
    <div id="ourClientSheet">
        <div class="sheet-drag-handle" onclick="closeOurClients()"></div>
        <div class="sheet-header-box">
            <h2>Dipercaya oleh Inovator Global</h2>
            <p>Dari perusahaan teknologi terkemuka hingga startup disruptif, kami membangun ekosistem digital berskala enterprise dengan standar tertinggi.</p>
        </div>
        
        <div class="sheet-marquee">
            <div class="sheet-marquee-inner">
                <!-- Set 1 -->
                <div class="sheet-logo-item"><i class="fa-brands fa-apple"></i> Apple</div>
                <div class="sheet-logo-item"><i class="fa-brands fa-google"></i> Google</div>
                <div class="sheet-logo-item"><i class="fa-brands fa-aws"></i> AWS</div>
                <div class="sheet-logo-item"><i class="fa-brands fa-microsoft"></i> Microsoft</div>
                <div class="sheet-logo-item"><i class="fa-brands fa-stripe"></i> Stripe</div>
                <div class="sheet-logo-item"><i class="fa-brands fa-figma"></i> Figma</div>
                <!-- Set 2 -->
                <div class="sheet-logo-item"><i class="fa-brands fa-apple"></i> Apple</div>
                <div class="sheet-logo-item"><i class="fa-brands fa-google"></i> Google</div>
                <div class="sheet-logo-item"><i class="fa-brands fa-aws"></i> AWS</div>
                <div class="sheet-logo-item"><i class="fa-brands fa-microsoft"></i> Microsoft</div>
                <div class="sheet-logo-item"><i class="fa-brands fa-stripe"></i> Stripe</div>
                <div class="sheet-logo-item"><i class="fa-brands fa-figma"></i> Figma</div>
            </div>
        </div>

        <div class="sheet-bento">
            <div class="sheet-card large">
                <i class="fa-solid fa-quote-left sheet-quote-icon"></i>
                <div class="sheet-review">"iCraft membantu kami bermigrasi dari sistem monolitik lama ke arsitektur microservices modern tanpa downtime sedikitpun. Kecepatan loading meningkat 400% dan latensi turun drastis. Kode yang mereka tulis sangat rapi layaknya standar Silicon Valley."</div>
                <div class="sheet-author">
                    <div class="sheet-avatar">S</div>
                    <div class="sheet-author-info">
                        <h4>Sarah Jenkins</h4>
                        <p>CTO, CloudTech Solutions</p>
                    </div>
                </div>
            </div>
            
            <div class="sheet-card">
                <i class="fa-solid fa-quote-left sheet-quote-icon"></i>
                <div class="sheet-review">"Desain UI/UX yang mereka hasilkan sangat luar biasa elegan dan intuitif. Konversi pengguna aktif kami meningkat 45% dalam sebulan pertama sejak peluncuran ulang aplikasi."</div>
                <div class="sheet-author">
                    <div class="sheet-avatar">M</div>
                    <div class="sheet-author-info">
                        <h4>Michael Chen</h4>
                        <p>Product Lead, CreativStudio</p>
                    </div>
                </div>
            </div>

            <div class="sheet-card">
                <i class="fa-solid fa-quote-left sheet-quote-icon"></i>
                <div class="sheet-review">"Infrastruktur backend yang sangat cepat dan aman. Mereka memastikan integrasi payment gateway kami berjalan tanpa hambatan dengan keamanan tingkat bank."</div>
                <div class="sheet-author">
                    <div class="sheet-avatar">B</div>
                    <div class="sheet-author-info">
                        <h4>Budi Santoso</h4>
                        <p>VP of Engineering, PayNusantara</p>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <script>
        function openOurClients(e) {
            if (e) e.preventDefault();
            document.getElementById('ourClientSheetOverlay').classList.add('active');
            document.getElementById('ourClientSheet').classList.add('active');
        }
        function closeOurClients() {
            document.getElementById('ourClientSheetOverlay').classList.remove('active');
            document.getElementById('ourClientSheet').classList.remove('active');
        }
    </script>
</body>'''
content = content.replace('</body>', html_to_inject)

with open('/Users/icad/pricelist/index.html', 'w') as f:
    f.write(content)

print("Injected Our Clients into index.html")
