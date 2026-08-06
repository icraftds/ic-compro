import re

with open('/Users/icad/pricelist/index.html', 'r') as f:
    content = f.read()

# 1. Update the "Contact Us" link to be clickable
content = content.replace(
    '<a class="menu-item" style="bottom: -80px; right: 20px; --rz: -8deg;">\n                        <span class="menu-indicator"></span>\n                        Contact Us\n                    </a>',
    '<a id="open-contact-sheet" class="menu-item" style="bottom: -80px; right: 20px; --rz: -8deg; cursor: pointer;">\n                        <span class="menu-indicator"></span>\n                        Contact Us\n                    </a>'
)

# 2. Add CSS
css_to_add = """
        /* Bottom Sheet Modal */
        .bs-overlay {
            position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
            background: rgba(255,255,255,0.2); backdrop-filter: blur(8px);
            z-index: 1000; opacity: 0; pointer-events: none; transition: opacity 0.4s ease;
        }
        .bs-overlay.active {
            opacity: 1; pointer-events: auto;
        }
        .bs-container {
            position: absolute; bottom: 0; left: 50%; transform: translateX(-50%) translateY(100%);
            width: 100%; max-width: 1000px; background: rgba(255,255,255,0.95);
            border: 1px solid rgba(0,0,0,0.08); border-bottom: none; border-radius: 40px 40px 0 0;
            padding: 30px 50px 50px; box-sizing: border-box; box-shadow: 0 -20px 50px rgba(0,0,0,0.1);
            transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
            color: #111;
        }
        .bs-overlay.active .bs-container {
            transform: translateX(-50%) translateY(0);
        }
        .bs-drag {
            width: 60px; height: 6px; background: rgba(0,0,0,0.15);
            border-radius: 10px; margin: 0 auto 30px auto; cursor: pointer;
        }
        .bs-header { text-align: center; margin-bottom: 40px; }
        .bs-header h1 { font-size: 2.5rem; margin: 0 0 10px 0; color: #111; }
        .bs-header h1 span { color: #1472FF; }
        .bs-header p { color: #444; margin: 0; }
        
        .bs-content { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; }
        .bs-info-card {
            background: #fff; border: 1px solid rgba(0,0,0,0.05); border-radius: 20px;
            padding: 20px; display: flex; align-items: center; gap: 20px; transition: all 0.3s;
        }
        .bs-info-card:hover { transform: translateX(10px); border-color: rgba(20,114,255,0.3); box-shadow: 0 10px 20px rgba(20,114,255,0.1); }
        .bs-icon {
            width: 50px; height: 50px; border-radius: 15px; background: rgba(20,114,255,0.1);
            display: flex; align-items: center; justify-content: center; font-size: 1.5rem; color: #1472FF;
        }
        .bs-details h3 { font-size: 1.1rem; margin: 0 0 5px 0; }
        .bs-details p { margin: 0; color: #444; font-size: 0.95rem; }
        
        .bs-form .form-control {
            width: 100%; background: #f9f9f9; border: 1px solid rgba(0,0,0,0.1); border-radius: 12px;
            padding: 14px 14px 14px 45px; margin-bottom: 20px; font-family: 'Inter', sans-serif; transition: all 0.3s; box-sizing: border-box;
        }
        .bs-form .form-control:focus { outline: none; border-color: #1472FF; box-shadow: 0 0 0 4px rgba(20,114,255,0.1); background: #fff; }
        .bs-input-wrapper { position: relative; }
        .bs-input-icon { position: absolute; left: 16px; top: 16px; color: #999; }
        .bs-btn-submit {
            width: 100%; padding: 14px; background: #111; color: #fff; border: none; border-radius: 12px;
            font-family: 'Fredoka', sans-serif; font-size: 1.1rem; cursor: pointer; transition: all 0.3s;
        }
        .bs-btn-submit:hover { background: #1472FF; transform: translateY(-3px); box-shadow: 0 10px 20px rgba(0,0,0,0.1); }
        
        @media(max-width: 768px) {
            .bs-content { grid-template-columns: 1fr; gap: 20px; }
            .bs-container { max-height: 85vh; overflow-y: auto; padding: 20px 25px 30px; border-radius: 30px 30px 0 0; }
        }
"""
content = content.replace('    </style>', css_to_add + '\n    </style>')

# 3. Add HTML
html_to_add = """
    <!-- Bottom Sheet Overlay -->
    <div class="bs-overlay" id="bs-overlay">
        <div class="bs-container" id="bs-container">
            <div class="bs-drag" id="bs-drag"></div>
            <div class="bs-header">
                <h1>Hubungi <span>Kami</span></h1>
                <p>Ada proyek luar biasa yang ingin dibangun? Mari diskusikan bersama.</p>
            </div>
            <div class="bs-content">
                <div class="bs-info">
                    <div class="bs-info-card" style="margin-bottom: 15px;">
                        <div class="bs-icon"><i class="fa-solid fa-envelope"></i></div>
                        <div class="bs-details"><h3>Email</h3><p>hello@icraft.id</p></div>
                    </div>
                    <div class="bs-info-card" style="margin-bottom: 15px;">
                        <div class="bs-icon"><i class="fa-brands fa-whatsapp"></i></div>
                        <div class="bs-details"><h3>WhatsApp</h3><p>+62 812 3456 7890</p></div>
                    </div>
                    <div class="bs-info-card">
                        <div class="bs-icon"><i class="fa-solid fa-location-dot"></i></div>
                        <div class="bs-details"><h3>Lokasi</h3><p>Jakarta Selatan, Indonesia</p></div>
                    </div>
                </div>
                <div class="bs-form">
                    <div class="bs-input-wrapper">
                        <input type="text" class="form-control" placeholder="Nama Lengkap">
                        <i class="fa-solid fa-user bs-input-icon"></i>
                    </div>
                    <div class="bs-input-wrapper">
                        <input type="email" class="form-control" placeholder="Alamat Email">
                        <i class="fa-solid fa-at bs-input-icon"></i>
                    </div>
                    <div class="bs-input-wrapper">
                        <textarea class="form-control" placeholder="Pesan atau detail proyek..." style="min-height: 100px; resize: none;"></textarea>
                        <i class="fa-solid fa-comment bs-input-icon"></i>
                    </div>
                    <button class="bs-btn-submit">Kirim Pesan <i class="fa-solid fa-paper-plane" style="margin-left:8px;"></i></button>
                </div>
            </div>
        </div>
    </div>
"""
content = content.replace('    <!-- Scripts -->', html_to_add + '\n    <!-- Scripts -->')

# 4. Add JS
js_to_add = """
        // Bottom Sheet Logic
        const btnContactUs = document.getElementById('open-contact-sheet');
        const bsOverlay = document.getElementById('bs-overlay');
        const bsContainer = document.getElementById('bs-container');
        const bsDrag = document.getElementById('bs-drag');

        function openSheet(e) {
            if (e) e.preventDefault();
            bsOverlay.classList.add('active');
        }

        function closeSheet() {
            bsOverlay.classList.remove('active');
        }

        btnContactUs.addEventListener('click', openSheet);
        
        // Close on overlay click
        bsOverlay.addEventListener('click', (e) => {
            if (e.target === bsOverlay) closeSheet();
        });
        
        // Close on drag handle click
        bsDrag.addEventListener('click', closeSheet);
"""
content = content.replace('        const worldEl = document.getElementById(\'world\');', js_to_add + '\n        const worldEl = document.getElementById(\'world\');')

with open('/Users/icad/pricelist/index.html', 'w') as f:
    f.write(content)

print("Injected bottom sheet into index.html")
