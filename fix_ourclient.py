import re

with open('/Users/icad/pricelist/ourclient.html', 'r') as f:
    content = f.read()

# Fix body overflow
content = content.replace(
    'overflow-x: hidden;\n            scroll-behavior: smooth;',
    'overflow: hidden;\n            height: 100vh;\n            width: 100vw;'
)

# Replace .container CSS with Bottom Sheet CSS
container_css_old = '''        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 100px 20px 60px;
            position: relative;
            z-index: 1;
        }'''

bottom_sheet_css = '''        .bottom-sheet-container {
            position: absolute;
            bottom: 0;
            left: 50%;
            transform: translateX(-50%) translateY(100%);
            width: 100%;
            max-width: 1100px;
            background: rgba(255, 255, 255, 0.95);
            border: 1px solid rgba(0, 0, 0, 0.08);
            border-bottom: none;
            border-radius: 40px 40px 0 0;
            backdrop-filter: blur(30px);
            -webkit-backdrop-filter: blur(30px);
            padding: 30px 40px 50px 40px;
            box-sizing: border-box;
            box-shadow: 0 -10px 40px rgba(0, 0, 0, 0.15), 0 -2px 10px rgba(0, 0, 0, 0.05);
            animation: slideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
            animation-delay: 0.1s;
            z-index: 50;
            max-height: 90vh;
            overflow-y: auto;
        }

        .bottom-sheet-container::-webkit-scrollbar {
            width: 8px;
        }
        .bottom-sheet-container::-webkit-scrollbar-track {
            background: transparent;
            margin-top: 20px;
            margin-bottom: 20px;
        }
        .bottom-sheet-container::-webkit-scrollbar-thumb {
            background: rgba(0, 0, 0, 0.2);
            border-radius: 4px;
        }
        .bottom-sheet-container::-webkit-scrollbar-thumb:hover {
            background: rgba(0, 0, 0, 0.4);
        }

        @keyframes slideUp {
            0% { transform: translateX(-50%) translateY(100%); }
            100% { transform: translateX(-50%) translateY(0); }
        }

        .drag-handle {
            width: 50px;
            height: 6px;
            background: rgba(0,0,0,0.15);
            border-radius: 10px;
            margin: 0 auto 30px auto;
        }
        
        @media (max-width: 1150px) {
            .bottom-sheet-container {
                max-width: 100%;
                border-radius: 30px 30px 0 0;
            }
        }
        
        .section-header {
            text-align: center;
            margin-bottom: 40px; /* Reduced from 60px because no top padding needed */
        }'''

content = content.replace(container_css_old, bottom_sheet_css)

# Adjust section-header CSS replacement specifically since it was duplicated above
content = content.replace('''        .section-header {
            text-align: center;
            margin-bottom: 60px;
        }''', '')

# Replace HTML <div class="container"> with bottom sheet
html_container = '''    <div class="bottom-sheet-container">
        <div class="drag-handle"></div>'''
content = content.replace('    <div class="container">', html_container)

with open('/Users/icad/pricelist/ourclient.html', 'w') as f:
    f.write(content)

print("Applied bottom sheet wrapper to ourclient.html.")
