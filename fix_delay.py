import re

with open('/Users/icad/pricelist/index.html', 'r') as f:
    content = f.read()

content = content.replace('}, 2000); // 2s delay', '}, 500); // 0.5s delay')

with open('/Users/icad/pricelist/index.html', 'w') as f:
    f.write(content)
