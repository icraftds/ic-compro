import os
import re

files_to_update = [
    'about.html',
    'pricing.html',
    'contactus.html',
    'portfolio.html',
    'icmarket.html',
    'ourclient.html',
    'buyuscoffee.html',
    'internship.html'
]

root_replacement = """        :root {
            --primary: #00f0ff; /* Biru muda */
            --primary-light: #70ffff;
            --primary-dark: #1472FF; /* Biru tua */
            --bg-color: #ffffff; /* Putih murni */
            --text-dark: #111111; /* Hitam */
            --text-muted: #444444; /* Hitam pudar (bukan abu-abu kusam) */
            --glass-bg: rgba(255, 255, 255, 0.7);
            --glass-border: rgba(255, 255, 255, 1);
            --coffee-color: #f97316;
        }"""

for file_name in files_to_update:
    filepath = os.path.join('/Users/icad/pricelist', file_name)
    if not os.path.exists(filepath):
        continue
        
    with open(filepath, 'r') as f:
        content = f.read()

    # 1. Replace :root
    content = re.sub(r':root\s*\{[^\}]+\}', root_replacement, content)

    # 2. Re-color the orbs back to the index.html colors (Cyan, Blue, Dark Blue)
    # Orb 1: Biru Tua (#1472FF)
    content = re.sub(
        r'\.orb-1\s*\{[^\}]+\}', 
        '.orb-1 { width: 500px; height: 500px; background: #1472FF; top: -150px; left: -150px; }', 
        content
    )
    # Orb 2: Biru Muda (#00f0ff)
    content = re.sub(
        r'\.orb-2\s*\{[^\}]+\}', 
        '.orb-2 { width: 450px; height: 450px; background: #00f0ff; bottom: -150px; right: -150px; animation-delay: -5s; }', 
        content
    )
    # Orb 3: Biru Sangat Tua (#0b57d0)
    content = re.sub(
        r'\.orb-3\s*\{[^\}]+\}', 
        '.orb-3 { width: 400px; height: 400px; background: #0b57d0; top: 30%; left: 35%; animation-delay: -10s; }', 
        content
    )
    
    # Increase orb blur so it's a soft glow instead of harsh circles
    content = content.replace('filter: blur(100px);', 'filter: blur(150px);')
    
    # Remove grayish box-shadows, use #1472FF and #00f0ff glows instead for that "iCraft" branding
    # Reverting Indigo glows to Cyan glows
    content = content.replace('rgba(79, 70, 229, 0.15)', 'rgba(0, 240, 255, 0.2)')
    content = content.replace('rgba(79, 70, 229, 0.1)', 'rgba(0, 240, 255, 0.15)')
    content = content.replace('rgba(79, 70, 229, 0.05)', 'rgba(0, 240, 255, 0.1)')
    
    # Change grid background line color to a soft black/blue rather than grey
    content = content.replace('rgba(0,0,0,0.03)', 'rgba(20, 114, 255, 0.05)')

    with open(filepath, 'w') as f:
        f.write(content)
        
