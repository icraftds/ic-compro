import re

with open('/Users/icad/pricelist/index.html', 'r') as f:
    content = f.read()

# 1. Update JS to add a class to body
js_find = """        function openSheet(e) {
            if (e) e.preventDefault();
            bsOverlay.classList.add('active');
        }

        function closeSheet() {
            bsOverlay.classList.remove('active');
        }"""
        
js_replace = """        function openSheet(e) {
            if (e) e.preventDefault();
            bsOverlay.classList.add('active');
            document.body.classList.add('sheet-open');
        }

        function closeSheet() {
            bsOverlay.classList.remove('active');
            document.body.classList.remove('sheet-open');
        }"""
content = content.replace(js_find, js_replace)

# 2. Update CSS for bottom-capsule
css_to_add = """
        /* Hide capsule when bottom sheet is open */
        body.sheet-open #bottom-capsule {
            opacity: 0;
            pointer-events: none;
            transform: translateX(-50%) translateY(20px);
        }
        #bottom-capsule {
            transition: opacity 0.3s ease, transform 0.3s ease !important;
        }
"""
content = content.replace('    </style>', css_to_add + '\n    </style>')

# 3. Ensure bs-overlay has max z-index just in case
content = content.replace('z-index: 1000; opacity: 0;', 'z-index: 999999; opacity: 0;')

with open('/Users/icad/pricelist/index.html', 'w') as f:
    f.write(content)
