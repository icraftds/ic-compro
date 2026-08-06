import re

with open('/Users/icad/pricelist/index.html', 'r') as f:
    content = f.read()

# Replace padding and bottom
content = re.sub(
    r'#bottom-capsule\s*\{[^}]*?\}',
    r'''#bottom-capsule {
            position: fixed;
            bottom: 24px;
            left: 50%;
            transform: translateX(-50%);
            z-index: 100;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 12px;
            background: rgba(255, 255, 255, 0.85);
            border: 1px solid rgba(255, 255, 255, 0.95);
            border-radius: 999px;
            padding: 12px 20px 20px 20px;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1), inset 0 2px 4px rgba(255, 255, 255, 1);
            backdrop-filter: blur(20px);
            transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1) !important;
        }''',
    content,
    count=1
)

with open('/Users/icad/pricelist/index.html', 'w') as f:
    f.write(content)

print("Updated via regex successfully.")
