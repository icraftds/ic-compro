import re

with open('/Users/icad/pricelist/index.html', 'r') as f:
    content = f.read()

# 1. Add CSS
css_to_add = """
        /* Climbing Coffee Animation */
        @keyframes climbBack {
            0% { transform: translate(var(--dx), var(--dy)) rotate(45deg); }
            12% { transform: translate(calc(var(--dx) * 0.88), calc(var(--dy) * 0.88)) rotate(15deg); }
            25% { transform: translate(calc(var(--dx) * 0.75), calc(var(--dy) * 0.75)) rotate(-15deg); }
            37% { transform: translate(calc(var(--dx) * 0.62), calc(var(--dy) * 0.62)) rotate(15deg); }
            50% { transform: translate(calc(var(--dx) * 0.50), calc(var(--dy) * 0.50)) rotate(-15deg); }
            62% { transform: translate(calc(var(--dx) * 0.38), calc(var(--dy) * 0.38)) rotate(15deg); }
            75% { transform: translate(calc(var(--dx) * 0.25), calc(var(--dy) * 0.25)) rotate(-15deg); }
            88% { transform: translate(calc(var(--dx) * 0.12), calc(var(--dy) * 0.12)) rotate(15deg); }
            100% { transform: translate(0, 0) rotate(0deg); }
        }
        .climbing-coffee {
            animation: climbBack 2s linear forwards !important;
        }
"""
content = content.replace('    </style>', css_to_add + '\n    </style>')

# 2. Update JS
js_find = """        function openSheet(e) {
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

js_replace = """        let coffeeAnimTimeout1, coffeeAnimTimeout2, coffeeAnimTimeout3;

        function openSheet(e) {
            if (e) e.preventDefault();
            bsOverlay.classList.add('active');
            
            // Calculate height of the bottom sheet
            const sheetHeight = bsContainer.offsetHeight;
            const capsule = document.getElementById('bottom-capsule');
            // Move capsule up by the height of the sheet + 20px padding
            capsule.style.transform = `translateX(-50%) translateY(-${sheetHeight + 20}px)`;
            
            // START COFFEE ANIMATION
            clearTimeout(coffeeAnimTimeout1);
            clearTimeout(coffeeAnimTimeout2);
            clearTimeout(coffeeAnimTimeout3);
            
            coffeeAnimTimeout1 = setTimeout(() => {
                const coffeeBtn = document.querySelector('.btn-coffee');
                const inputs = document.querySelectorAll('.bs-input-wrapper');
                if(!inputs || inputs.length < 2) return;
                
                const rect1 = inputs[0].getBoundingClientRect(); // Nama Lengkap
                const rect2 = inputs[1].getBoundingClientRect(); // Email
                const btnRect = coffeeBtn.getBoundingClientRect();
                
                // Gap between input 1 and 2
                const gapY = rect1.bottom + ((rect2.top - rect1.bottom) / 2);
                const gapX = rect1.left + (rect1.width / 2);
                
                const deltaX = gapX - (btnRect.left + btnRect.width/2);
                const deltaY = gapY - (btnRect.top + btnRect.height/2);
                
                // Fall animation
                coffeeBtn.style.transition = 'transform 0.8s cubic-bezier(0.5, 0, 0.75, 0)';
                coffeeBtn.style.transform = `translate(${deltaX}px, ${deltaY}px) rotate(45deg)`;
                
                // Wait 1.5s down there, then climb
                coffeeAnimTimeout2 = setTimeout(() => {
                    coffeeBtn.style.transition = 'none';
                    coffeeBtn.style.setProperty('--dx', deltaX + 'px');
                    coffeeBtn.style.setProperty('--dy', deltaY + 'px');
                    coffeeBtn.classList.add('climbing-coffee');
                    
                    // Reset after climb finishes (2s)
                    coffeeAnimTimeout3 = setTimeout(() => {
                        coffeeBtn.classList.remove('climbing-coffee');
                        coffeeBtn.style.transform = '';
                        coffeeBtn.style.transition = 'all 0.3s ease';
                    }, 2000);
                }, 1500);
            }, 3000); // 3s delay
        }

        function closeSheet() {
            bsOverlay.classList.remove('active');
            const capsule = document.getElementById('bottom-capsule');
            // Reset position
            capsule.style.transform = `translateX(-50%) translateY(0)`;
            
            // Abort animation if sheet is closed
            clearTimeout(coffeeAnimTimeout1);
            clearTimeout(coffeeAnimTimeout2);
            clearTimeout(coffeeAnimTimeout3);
            const coffeeBtn = document.querySelector('.btn-coffee');
            if(coffeeBtn) {
                coffeeBtn.classList.remove('climbing-coffee');
                coffeeBtn.style.transform = '';
                coffeeBtn.style.transition = 'all 0.3s ease';
            }
        }"""
content = content.replace(js_find, js_replace)

with open('/Users/icad/pricelist/index.html', 'w') as f:
    f.write(content)
