import re

with open('/Users/icad/pricelist/index.html', 'r') as f:
    content = f.read()

# 1. Remove the old hiding CSS
content = content.replace("""        /* Hide capsule when bottom sheet is open */
        body.sheet-open #bottom-capsule {
            opacity: 0;
            pointer-events: none;
            transform: translateX(-50%) translateY(20px);
        }
        #bottom-capsule {
            transition: opacity 0.3s ease, transform 0.3s ease !important;
        }""", """        #bottom-capsule {
            transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1) !important;
            z-index: 9999999 !important; /* Ensure it stays above the overlay */
        }""")

# 2. Update JS to calculate height and translate
js_find = """        function openSheet(e) {
            if (e) e.preventDefault();
            bsOverlay.classList.add('active');
            document.body.classList.add('sheet-open');
        }

        function closeSheet() {
            bsOverlay.classList.remove('active');
            document.body.classList.remove('sheet-open');
        }"""
        
js_replace = """        function openSheet(e) {
            if (e) e.preventDefault();
            bsOverlay.classList.add('active');
            
            // Calculate height of the bottom sheet
            const sheetHeight = bsContainer.offsetHeight;
            const capsule = document.getElementById('bottom-capsule');
            // Move capsule up by the height of the sheet + 20px padding
            capsule.style.transform = `translateX(-50%) translateY(-${sheetHeight + 20}px)`;
        }

        function closeSheet() {
            bsOverlay.classList.remove('active');
            const capsule = document.getElementById('bottom-capsule');
            // Reset position
            capsule.style.transform = `translateX(-50%) translateY(0)`;
        }"""

content = content.replace(js_find, js_replace)

with open('/Users/icad/pricelist/index.html', 'w') as f:
    f.write(content)
