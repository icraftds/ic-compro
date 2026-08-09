import re

with open('/Users/icad/pricelist/about.html', 'r') as f:
    content = f.read()

# 1. CSS Variables
content = content.replace('--bg-color: #0f172a; /* Changed to dark mode for vibrant neon colors */', '--bg-color: #ffffff;')
content = content.replace('--text-light: #f8fafc;', '--text-light: #111111;')
content = content.replace('--text-muted: #94a3b8;', '--text-muted: #555555;')
content = content.replace('--glass-bg: rgba(30, 41, 59, 0.6);', '--glass-bg: rgba(255, 255, 255, 0.7);')
content = content.replace('--glass-border: rgba(255, 255, 255, 0.1);', '--glass-border: rgba(255, 255, 255, 1);')

# 2. Fixed BG & Grid
content = content.replace('background: #020617;', 'background: #ffffff;')
content = content.replace('linear-gradient(to right, rgba(255, 255, 255, 0.03)', 'linear-gradient(to right, rgba(20, 114, 255, 0.05)')
content = content.replace('linear-gradient(to bottom, rgba(255, 255, 255, 0.03)', 'linear-gradient(to bottom, rgba(20, 114, 255, 0.05)')

# 3. Nav Btn
content = content.replace('background: rgba(255, 255, 255, 0.1); border: 1px solid rgba(255,255,255,0.2);', 'background: rgba(255, 255, 255, 0.85); border: 1px solid var(--glass-border);')
content = content.replace('color: white;', 'color: var(--text-light);')
content = content.replace('rgba(255, 255, 255, 0.2); transform', 'rgba(255, 255, 255, 1); transform')

# 4. Hero
content = content.replace('text-shadow: 0 0 40px rgba(0, 240, 255, 0.3);', 'text-shadow: 0 10px 30px rgba(0, 240, 255, 0.15);')

# 5. Bento
content = content.replace('box-shadow: 0 20px 40px rgba(0,0,0,0.4)', 'box-shadow: 0 20px 40px rgba(0,0,0,0.08)')

# 6. Stats
content = content.replace('background: linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.01));', 'background: linear-gradient(135deg, rgba(20,114,255,0.05), rgba(139,92,246,0.05));')
content = content.replace('border: 1px solid rgba(255,255,255,0.05);', 'border: 1px solid rgba(255,255,255,0.9);')
content = content.replace('text-shadow: 0 0 20px rgba(255,255,255,0.2);', 'text-shadow: none;')
content = content.replace('color: white;', 'color: var(--primary-dark);')

# 7. Timeline
content = content.replace('background: rgba(255,255,255,0.1);', 'background: rgba(0,0,0,0.05);')
content = content.replace('border-color: rgba(255,255,255,0.3);', 'border-color: rgba(0,0,0,0.1);')
content = content.replace('background: white;', 'background: var(--bg-color);') # dot active
# The script replaced all 'color: white;' above, so timeline titles are already fixed.

# 8. ISO Core Strengths
content = content.replace('background: rgba(30,41,59,0.8);', 'background: rgba(255,255,255,0.7);')
content = content.replace('border: 1px solid rgba(255,255,255,0.1); border-top: 1px solid rgba(255, 255, 255, 0.3); border-left: 1px solid rgba(255, 255, 255, 0.3);', 'border: 1px solid rgba(255,255,255,1);')
content = content.replace('box-shadow: 0 24px 48px rgba(0, 0, 0, 0.5);', 'box-shadow: 0 24px 48px rgba(0, 0, 0, 0.05);')
content = content.replace('background: rgba(30,41,59,0.95);', 'background: rgba(255,255,255,0.9);')
content = content.replace('box-shadow: 0 32px 64px rgba(0,0,0,0.6),', 'box-shadow: 0 32px 64px rgba(0,0,0,0.08),')
content = content.replace('filter: drop-shadow(0 0 10px var(--iso-color));', '')

# 9. Team
content = content.replace('background: rgba(255,255,255,0.05);', 'background: rgba(255,255,255,0.9);')

# 10. Fix some specific white colors inside buttons and avatars that got changed
content = content.replace('color: var(--text-light); padding: 18px 40px;', 'color: #ffffff; padding: 18px 40px;')
content = content.replace('color: var(--text-light); /* was white */', 'color: #ffffff;')

# For timeline dot active state
content = content.replace('background: var(--bg-color); }', 'background: #ffffff; }')

# 11. Increase orb opacity for light theme
content = content.replace('opacity: 0.45;', 'opacity: 0.5;')

with open('/Users/icad/pricelist/about.html', 'w') as f:
    f.write(content)

print("Light mode CSS applied successfully.")
