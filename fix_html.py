import re

with open('/Users/icad/pricelist/index.html', 'r') as f:
    content = f.read()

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

# Inject before the first <script> tag
content = content.replace('    <script>', html_to_add + '\n    <script>')

with open('/Users/icad/pricelist/index.html', 'w') as f:
    f.write(content)
