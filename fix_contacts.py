import re

with open('/Users/icad/pricelist/index.html', 'r') as f:
    content = f.read()

# Replace Email
content = content.replace(
    '<div class="bs-details"><h3>Email</h3><p>hello@icraft.id</p></div>',
    '<div class="bs-details"><h3>Email</h3><p>icraft.digitals@gmail.com</p></div>'
)

# Replace WhatsApp
content = content.replace(
    '<div class="bs-details"><h3>WhatsApp</h3><p>+62 812 3456 7890</p></div>',
    '<div class="bs-details"><h3>WhatsApp</h3><p>+62 851-7426-4123</p></div>'
)

# Replace Lokasi / Alamat
content = content.replace(
    '<div class="bs-details"><h3>Lokasi</h3><p>Jakarta Selatan, Indonesia</p></div>',
    '<div class="bs-details"><h3>Alamat Kantor</h3><p style="line-height: 1.4; font-size: 0.85rem;">Jl. Mitra Sejati Raya C2 No.5, Cinunuk, Kec. Cileunyi, Kab. Bandung, Jawa Barat 40624</p></div>'
)

with open('/Users/icad/pricelist/index.html', 'w') as f:
    f.write(content)
