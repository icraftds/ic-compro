import re

with open('/Users/icad/pricelist/index.html', 'r') as f:
    content = f.read()

# 1. Add FontAwesome CDN
fonts_tag = '<link\n        href="https://fonts.googleapis.com/css2?family=Fredoka:wght@600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"\n        rel="stylesheet">'
new_fonts_tag = fonts_tag + '\n    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">'
content = content.replace(fonts_tag, new_fonts_tag)

# 2. Restore modern icons since FA is now loaded
content = content.replace('<i class="fa-solid fa-at bs-input-icon"></i>', '<i class="fa-regular fa-envelope bs-input-icon"></i>')
content = content.replace('<i class="fa-solid fa-comment bs-input-icon"></i>', '<i class="fa-regular fa-message bs-input-icon"></i>')

with open('/Users/icad/pricelist/index.html', 'w') as f:
    f.write(content)
