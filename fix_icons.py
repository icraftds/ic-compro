import re

with open('/Users/icad/pricelist/index.html', 'r') as f:
    content = f.read()

# Revert to fa-solid since fa-regular might not be loaded in the user's FontAwesome kit
content = content.replace('<i class="fa-regular fa-envelope bs-input-icon"></i>', '<i class="fa-solid fa-envelope bs-input-icon"></i>')
content = content.replace('<i class="fa-regular fa-user bs-input-icon"></i>', '<i class="fa-solid fa-user bs-input-icon"></i>')
content = content.replace('<i class="fa-regular fa-message bs-input-icon"></i>', '<i class="fa-solid fa-message bs-input-icon"></i>')

with open('/Users/icad/pricelist/index.html', 'w') as f:
    f.write(content)
