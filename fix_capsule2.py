import re

with open('/Users/icad/pricelist/index.html', 'r') as f:
    content = f.read()

# First block
block1 = """        /* Bottom Center Capsule */
        #bottom-capsule {
            position: fixed;
            bottom: 36px;
            left: 50%;
            transform: translateX(-50%);
            z-index: 100;
            display: flex;
            align-items: center;
            gap: 10px;
            background: rgba(255, 255, 255, 0.85);
            border: 1px solid rgba(255, 255, 255, 0.95);
            border-radius: 999px;
            padding: 8px;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1), inset 0 2px 4px rgba(255, 255, 255, 1);
            backdrop-filter: blur(20px);
            transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }"""

new_block1 = """        /* Bottom Center Capsule */
        #bottom-capsule {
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
            padding: 14px 20px 8px 20px; /* More top padding to offset the 6px button shadow, centering them visually */
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1), inset 0 2px 4px rgba(255, 255, 255, 1);
            backdrop-filter: blur(20px);
            transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1) !important;
        }"""

if block1 in content:
    content = content.replace(block1, new_block1)

# Second block (duplicate)
block2 = """        #bottom-capsule {
            position: fixed;
            bottom: 36px;
            left: 50%;
            transform: translateX(-50%);
            display: flex;
            gap: 12px;
            z-index: 100;
            transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }"""

if block2 in content:
    content = content.replace(block2, "")

# Third block (transition duplicate)
block3 = """        #bottom-capsule {
            transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1) !important;
            z-index: 9999999 !important; /* Ensure it stays above the overlay */
        }"""

new_block3 = """        #bottom-capsule.capsule-elevated {
            z-index: 9999999 !important; /* Ensure it stays above the overlay when needed */
        }"""

if block3 in content:
    content = content.replace(block3, new_block3)


with open('/Users/icad/pricelist/index.html', 'w') as f:
    f.write(content)

print("Updated bottom-capsule CSS successfully.")
