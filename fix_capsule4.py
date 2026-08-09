import re

with open('/Users/icad/pricelist/index.html', 'r') as f:
    content = f.read()

# 1. Remove old btn-market and btn-coffee styles
old_btn_styles = """        .btn-market {
            background: linear-gradient(135deg, #1472FF, #00f0ff);
            color: white;
            box-shadow: 0 4px 15px rgba(20, 114, 255, 0.25);
        }
        .btn-market:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(20, 114, 255, 0.4);
        }
        .btn-coffee {
            background: linear-gradient(135deg, #f59e0b, #fbbf24);
            color: white;
            box-shadow: 0 4px 15px rgba(245, 158, 11, 0.25);
        }
        .btn-coffee:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(245, 158, 11, 0.4);
        }"""

if old_btn_styles in content:
    content = content.replace(old_btn_styles, "")
else:
    print("Old btn styles not found, probably already deleted.")

# 2. Update #bottom-capsule styling
new_capsule_css = r'''#bottom-capsule {
            position: fixed;
            bottom: -5px; /* Sink slightly to hide any border artifacts at the bottom */
            left: 50%;
            transform: translateX(-50%);
            z-index: 9999999;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 16px;
            width: 100%;
            max-width: 600px;
            background: rgba(255, 255, 255, 0.85);
            border-top: 1px solid rgba(255, 255, 255, 0.95);
            border-radius: 30px 30px 0 0;
            padding: 24px 20px 32px 20px;
            box-shadow: 0 -10px 40px rgba(0, 0, 0, 0.08), inset 0 2px 4px rgba(255, 255, 255, 1);
            backdrop-filter: blur(20px);
            transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1) !important;
        }'''

content = re.sub(
    r'#bottom-capsule\s*\{[^}]*?\}',
    new_capsule_css,
    content,
    count=1
)

# 3. Update body.sheet-open #bottom-capsule
sheet_open_capsule = r'''        /* Hide capsule when bottom sheet is open */
        body.sheet-open #bottom-capsule {
            transform: translateX(-50%) translateY(-330px);
            opacity: 1;
            pointer-events: auto;
        }'''

new_sheet_open_capsule = r'''        /* Hide capsule when bottom sheet is open */
        body.sheet-open #bottom-capsule {
            /* Instead of moving up, we let it stay at the bottom, and the bottom sheet sits above/behind it */
            /* Or we can move it down so it disappears? "nantinya juga menyatu jika ada bottom sheet, namun agak melengkun terbalik" */
            /* Actually, if it stays at the bottom, and the bottom sheet opens, they will visually merge! */
            transform: translateX(-50%) translateY(0);
            box-shadow: none;
            background: transparent;
            border: none;
            backdrop-filter: none;
        }'''

content = content.replace(sheet_open_capsule, new_sheet_open_capsule)

with open('/Users/icad/pricelist/index.html', 'w') as f:
    f.write(content)

print("Updated CSS successfully.")
