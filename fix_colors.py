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

for file_name in files_to_update:
    filepath = os.path.join('/Users/icad/pricelist', file_name)
    if not os.path.exists(filepath):
        continue
        
    with open(filepath, 'r') as f:
        content = f.read()

    # Revert specific classes to white text
    content = content.replace('.price-tag {\n            position: absolute;\n            top: 20px;\n            right: 20px;\n            background: linear-gradient(135deg, var(--primary-dark), var(--primary));\n            color: var(--text-dark);', '.price-tag {\n            position: absolute;\n            top: 20px;\n            right: 20px;\n            background: linear-gradient(135deg, var(--primary-dark), var(--primary));\n            color: white;')
    
    content = content.replace('.btn-submit {\n            display: block;\n            width: 100%;\n            padding: 16px;\n            background: linear-gradient(135deg, #ff5e00, #ff9d00);\n            color: var(--text-dark);', '.btn-submit {\n            display: block;\n            width: 100%;\n            padding: 16px;\n            background: linear-gradient(135deg, #ff5e00, #ff9d00);\n            color: white;')
    
    content = content.replace('.submit-btn {\n            padding: 15px 30px;\n            background: linear-gradient(135deg, var(--primary-dark), var(--primary));\n            color: var(--text-dark);', '.submit-btn {\n            padding: 15px 30px;\n            background: linear-gradient(135deg, var(--primary-dark), var(--primary));\n            color: white;')
    
    # Check if there are other linear gradients that need white text
    
    # Fix the card backgrounds
    content = content.replace('background: rgba(15, 23, 42, 0.7);', 'background: rgba(255, 255, 255, 0.9);')
    content = content.replace('background: rgba(15, 23, 42, 0.9);', 'background: rgba(255, 255, 255, 0.9);')
    content = content.replace('background: rgba(15, 23, 42, 0.6);', 'background: rgba(255, 255, 255, 0.8);')

    with open(filepath, 'w') as f:
        f.write(content)
        
