import re

with open('/Users/icad/pricelist/index.html', 'r') as f:
    content = f.read()

# 1. Base hover
base_hover = r'''        .btn-3d-pill:hover {
            transform: translateY(2px);
            box-shadow: 0 4px 0 #0093e9, 0 12px 24px rgba(24,139,246,0.35);
            filter: brightness(1.05);
        }
        .btn-3d-pill:active {'''

content = content.replace('        .btn-3d-pill:active {', base_hover)

# 2. Market hover
market_hover = r'''        .btn-3d-pill.btn-market:hover {
            box-shadow: 0 4px 0 #6D28D9, 0 12px 24px rgba(139,92,246,0.35);
        }
        .btn-3d-pill.btn-market:active {'''

content = content.replace('        .btn-3d-pill.btn-market:active {', market_hover)

# 3. Coffee hover
coffee_hover = r'''        .btn-3d-pill.btn-coffee:hover {
            box-shadow: 0 4px 0 #D97706, 0 12px 24px rgba(245,158,11,0.35);
        }
        .btn-3d-pill.btn-coffee:active {'''

content = content.replace('        .btn-3d-pill.btn-coffee:active {', coffee_hover)

with open('/Users/icad/pricelist/index.html', 'w') as f:
    f.write(content)

print("Added hover states successfully.")
