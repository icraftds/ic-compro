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
            --primary: #4f46e5;
            --primary-light: #818cf8;
            --primary-dark: #3730a3;
            --bg-color: #fcfcfd;
            --text-dark: #111827;
            --text-muted: #4b5563;
            --glass-bg: rgba(255, 255, 255, 0.65);
            --glass-border: rgba(255, 255, 255, 1);
            --coffee-color: #f97316; /* If exists */
        }"""

for file_name in files_to_update:
    filepath = os.path.join('/Users/icad/pricelist', file_name)
    if not os.path.exists(filepath):
        continue
        
    with open(filepath, 'r') as f:
        content = f.read()

    # 1. Replace :root block
    content = re.sub(r':root\s*\{[^\}]+\}', root_replacement, content)

    # 2. Update Grid Background (Light gray lines instead of white lines)
    content = content.replace('rgba(255,255,255,0.03)', 'rgba(0,0,0,0.03)')
    
    # 3. Enhance Glassmorphism Blur & Borders
    content = content.replace('blur(15px)', 'blur(25px)')
    content = content.replace('rgba(255,255,255,0.9)', 'rgba(255, 255, 255, 1)')
    
    # 4. Transform Orbs into Mesh Gradient
    content = content.replace('filter: blur(100px);', 'filter: blur(150px);')
    content = re.sub(
        r'\.orb-1\s*\{[^\}]+\}', 
        '.orb-1 { width: 500px; height: 500px; background: linear-gradient(135deg, #e0e7ff, #c7d2fe); top: -150px; left: -150px; }', 
        content
    )
    content = re.sub(
        r'\.orb-2\s*\{[^\}]+\}', 
        '.orb-2 { width: 450px; height: 450px; background: linear-gradient(135deg, #fce7f3, #fbcfe8); bottom: -150px; right: -150px; animation-delay: -5s; }', 
        content
    )
    content = re.sub(
        r'\.orb-3\s*\{[^\}]+\}', 
        '.orb-3 { width: 400px; height: 400px; background: linear-gradient(135deg, #e0f2fe, #bae6fd); top: 30%; left: 35%; animation-delay: -10s; }', 
        content
    )
    
    # 5. Soft Diffused Shadows (Replace all remaining ugly dark/grey shadows)
    # Target things like box-shadow: -20px 20px 40px rgba(0, 0, 0, 0.08);
    # or box-shadow: 0 4px 15px rgba(0,0,0,0.2)
    # We will use a regex to capture box-shadows ending in rgba(0,0,0,X) and replace them.
    content = re.sub(
        r'box-shadow:\s*[^;]*rgba\(\s*0\s*,\s*0\s*,\s*0\s*,\s*0\.\d+\s*\)\s*;',
        'box-shadow: 0 24px 48px rgba(0, 0, 0, 0.03), 0 8px 16px rgba(0, 0, 0, 0.03);',
        content
    )
    # Also replace multiple shadow declarations like the one in about.html hover:
    # -40px 40px 50px rgba(0, 0, 0, 0.12), 0 0 40px rgba(14, 165, 233, 0.3)
    content = re.sub(
        r'-40px 40px 50px rgba\(0, 0, 0, 0\.\d+\)',
        '0 32px 64px rgba(0, 0, 0, 0.04), 0 16px 32px rgba(0, 0, 0, 0.02)',
        content
    )
    content = content.replace('rgba(14, 165, 233, 0.4)', 'rgba(79, 70, 229, 0.15)') # Update neon glows to Indigo
    content = content.replace('rgba(14, 165, 233, 0.3)', 'rgba(79, 70, 229, 0.1)')
    content = content.replace('rgba(14, 165, 233, 0.2)', 'rgba(79, 70, 229, 0.05)')
    content = content.replace('rgba(14, 165, 233, 0.15)', 'rgba(79, 70, 229, 0.05)')
    
    # 6. Adjust Glass Card Backgrounds
    content = content.replace('rgba(255, 255, 255, 0.9)', 'rgba(255, 255, 255, 0.8)') # Don't make it too opaque on hover
    
    with open(filepath, 'w') as f:
        f.write(content)
        
    print(f"Professionalised {file_name}")

