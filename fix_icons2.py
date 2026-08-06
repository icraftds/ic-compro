import re

with open('/Users/icad/pricelist/index.html', 'r') as f:
    content = f.read()

# Fix CSS for icon z-index
content = content.replace(
    'color: #a1a1aa; font-size: 1.1rem; transition: color 0.4s ease;',
    'color: #a1a1aa; font-size: 1.1rem; transition: color 0.4s ease; z-index: 10; pointer-events: none;'
)

# Restore exact original icons
content = content.replace('<i class="fa-solid fa-envelope bs-input-icon"></i>', '<i class="fa-solid fa-at bs-input-icon"></i>')
content = content.replace('<i class="fa-solid fa-message bs-input-icon"></i>', '<i class="fa-solid fa-comment bs-input-icon"></i>')

with open('/Users/icad/pricelist/index.html', 'w') as f:
    f.write(content)
