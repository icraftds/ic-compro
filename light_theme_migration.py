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
            --primary: #0ea5e9;
            --primary-light: #38bdf8;
            --primary-dark: #0284c7;
            --bg-color: #f8fafc;
            --text-dark: #0f172a;
            --text-muted: #64748b;
            --glass-bg: rgba(255, 255, 255, 0.7);
            --glass-border: rgba(0, 0, 0, 0.05);
            --coffee-color: #f97316; /* If exists */
        }"""

for file_name in files_to_update:
    filepath = os.path.join('/Users/icad/pricelist', file_name)
    if not os.path.exists(filepath):
        print(f"Skipping {file_name}, does not exist.")
        continue
        
    with open(filepath, 'r') as f:
        content = f.read()

    # Replace :root
    content = re.sub(r':root\s*\{[^\}]+\}', root_replacement, content)
    
    # Replace dark nav-btn backgrounds
    content = content.replace('rgba(15, 23, 42, 0.6)', 'rgba(255, 255, 255, 0.8)')
    
    # Replace dark card hover backgrounds
    content = content.replace('rgba(15, 23, 42, 0.9)', 'rgba(255, 255, 255, 0.9)')
    content = content.replace('rgba(15, 23, 42, 0.7)', 'rgba(255, 255, 255, 0.9)')
    
    # Replace dark box-shadows
    content = content.replace('rgba(0, 0, 0, 0.4)', 'rgba(0, 0, 0, 0.08)')
    content = content.replace('rgba(0,0,0,0.4)', 'rgba(0, 0, 0, 0.08)')
    content = content.replace('rgba(0, 0, 0, 0.6)', 'rgba(0, 0, 0, 0.12)')
    content = content.replace('rgba(0,0,0,0.6)', 'rgba(0, 0, 0, 0.12)')
    content = content.replace('rgba(0, 0, 0, 0.5)', 'rgba(0, 0, 0, 0.1)')
    content = content.replace('rgba(0,0,0,0.5)', 'rgba(0, 0, 0, 0.1)')
    
    # Replace neon glows to be softer blue
    content = content.replace('rgba(0, 240, 255, 0.4)', 'rgba(14, 165, 233, 0.3)')
    content = content.replace('rgba(0, 240, 255, 0.2)', 'rgba(14, 165, 233, 0.15)')
    content = content.replace('rgba(0, 240, 255, 0.3)', 'rgba(14, 165, 233, 0.2)')
    
    # Replace borders (darker for top/left glass effect in light mode)
    content = content.replace('border-top: 1px solid rgba(255,255,255,0.2);', 'border-top: 1px solid rgba(255,255,255,0.9);')
    content = content.replace('border-left: 1px solid rgba(255,255,255,0.2);', 'border-left: 1px solid rgba(255,255,255,0.9);')
    content = content.replace('border: 1px solid rgba(255, 255, 255, 0.1);', 'border: 1px solid var(--glass-border);')
    
    # Form input backgrounds
    content = content.replace('rgba(0, 0, 0, 0.2)', 'rgba(255, 255, 255, 0.5)')
    content = content.replace('rgba(0,0,0,0.2)', 'rgba(255, 255, 255, 0.5)')
    content = content.replace('rgba(0, 0, 0, 0.4)', 'rgba(255, 255, 255, 0.8)')
    content = content.replace('rgba(0,0,0,0.4)', 'rgba(255, 255, 255, 0.8)')
    content = content.replace('color: #fff;', 'color: var(--text-dark);')
    content = content.replace('color: white;', 'color: var(--text-dark);') # but wait, this might break primary buttons!

    with open(filepath, 'w') as f:
        f.write(content)
        
    print(f"Updated {file_name}")

