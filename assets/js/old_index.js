// Set current date
        const dateEl = document.getElementById('current-date');
        const today = new Date();
        const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
        if (dateEl) {
            dateEl.textContent = `${days[today.getDay()]}, ${today.getDate()} ${months[today.getMonth()]} ${today.getFullYear()}`;
        }

        // Live clock
        function updateClock() {
            const now = new Date();
            const h = String(now.getHours()).padStart(2, '0');
            const m = String(now.getMinutes()).padStart(2, '0');
            const s = String(now.getSeconds()).padStart(2, '0');
            document.getElementById('live-clock').textContent = `${h}:${m}:${s}`;
        }
        updateClock();
        setInterval(updateClock, 1000);

        // Client counter animation
        const counterEl = document.getElementById('client-counter');
        let counterTarget = 85;
        let counterVal = 0;
        function animateCounter() {
            if (!counterEl) return;
            if (counterVal < counterTarget) {
                counterVal += Math.ceil((counterTarget - counterVal) / 12);
                if (counterVal > counterTarget) counterVal = counterTarget;
                counterEl.textContent = counterVal + '+';
                requestAnimationFrame(animateCounter);
            }
        }
        setTimeout(animateCounter, 600);

        // Wait for fonts to load before measuring and generating 3D text
        document.fonts.ready.then(() => {
            const container = document.getElementById('text-container');
            const depth = 35;
            const steps = 14; // Reduced from 35 to 14 layers for 60fps GPU performance while preserving solid 3D look
            const textStr = 'iCraft';

            // Measure text metrics with EXACT font styling
            const hiddenWord = document.createElement('div');
            hiddenWord.style.cssText = 'position: absolute; visibility: hidden; font-size: 160px; font-weight: 700; font-family: "Fredoka", sans-serif; letter-spacing: 0.05em; display: flex; white-space: pre;';
            textStr.split('').forEach(c => {
                const s = document.createElement('span');
                s.textContent = c;
                hiddenWord.appendChild(s);
            });
            document.body.appendChild(hiddenWord);

            const letterMetrics = Array.from(hiddenWord.children).map(s => ({
                char: s.textContent,
                width: s.offsetWidth,
                left: s.offsetLeft
            }));
            const wordWidth = letterMetrics[letterMetrics.length - 1].left + letterMetrics[letterMetrics.length - 1].width;
            document.body.removeChild(hiddenWord);

            container.style.width = `${wordWidth}px`;
            container.style.left = `calc(50% - ${wordWidth / 2}px)`;

            const fragment = document.createDocumentFragment();

            letterMetrics.forEach((metric, idx) => {
                const letterCont = document.createElement('div');
                letterCont.className = `letter-container char-${idx}`;
                letterCont.style.left = `${metric.left}px`;
                letterCont.style.width = `${metric.width}px`;

                // Only apply SVG mask on characters within the 140px swoosh region ('i' and 'C')
                const maskPosX = -metric.left;
                const maskStyle = metric.left < 140 ? `
                    -webkit-mask-image: url(&quot;data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 140 50'%3E%3Cpath d='M 0 50 Q 70 38 140 15 Q 70 44 0 50 Z' fill='black' /%3E%3C/svg%3E&quot;), linear-gradient(black, black);
                    -webkit-mask-position: ${maskPosX}px calc(100% - 35px), 0 0;
                    -webkit-mask-size: 140px 50px, 100% 100%;
                    -webkit-mask-repeat: no-repeat;
                    -webkit-mask-composite: destination-out;
                    mask-composite: exclude;
                ` : '';

                const shadow = document.createElement('div');
                shadow.className = 'text-layer shadow-layer';
                shadow.innerHTML = `<span style="letter-spacing: 0.05em; color: transparent; text-shadow: 0px 0px 20px rgba(20,114,255, 0.6), -30px 30px 50px rgba(0,240,255, 0.4), 20px -20px 50px rgba(11,87,208, 0.3);">${metric.char}</span>`;
                letterCont.appendChild(shadow);

                for (let s = 1; s < steps; s++) {
                    const layer = document.createElement('div');
                    layer.className = 'text-layer';
                    const z = ((s / steps) * depth).toFixed(2);
                    layer.style.transform = `translateZ(${z}px)`;

                    // Use lightweight interpolated solid color instead of per-layer background-clip: text
                    const progress = s / steps;
                    const t = Math.sin(progress * Math.PI);
                    const r = Math.round(11 + t * 9);
                    const g = Math.round(87 + t * 27);
                    const b = Math.round(208 + t * 47);

                    layer.innerHTML = `
                    <div style="position:relative; display:flex; justify-content:center; align-items:center; width:100%; height:100%;">
                        <span style="color: rgb(${r},${g},${b}); ${maskStyle} letter-spacing: 0.05em; display:inline-block;">${metric.char}</span>
                    </div>
                `;
                    letterCont.appendChild(layer);
                }

                const topLayer = document.createElement('div');
                topLayer.className = 'text-layer top-layer';
                topLayer.style.transform = `translateZ(${depth}px)`;

                let topStyle = metric.char === 'i' ? `background: linear-gradient(to bottom, #00f0ff 0%, #00f0ff 32%, #1472FF 32%, #1472FF 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent;` : `color: #1472FF;`;

                topLayer.innerHTML = `
                <div style="position:relative; display:flex; justify-content:center; align-items:center; width:100%; height:100%;">
                    <span style="${topStyle} ${maskStyle} letter-spacing: 0.05em; display:inline-block;">${metric.char}</span>
                </div>
            `;
                letterCont.appendChild(topLayer);
                fragment.appendChild(letterCont);
            });

            // Add independent container for floating logo
            const lastMetric = letterMetrics[letterMetrics.length - 1];
            const logoCont = document.createElement('div');
            logoCont.className = 'letter-container char-logo';
            logoCont.style.left = `${lastMetric.left + lastMetric.width}px`;
            logoCont.style.width = `46px`; // Width of the 3x2 grid logo

            const logoShadow = document.createElement('div');
            logoShadow.className = 'text-layer shadow-layer';
            logoCont.appendChild(logoShadow);

            for (let s = 1; s < steps; s++) {
                const layer = document.createElement('div');
                layer.className = 'text-layer';
                const z = ((s / steps) * depth).toFixed(2);
                layer.style.transform = `translateZ(${z}px)`;
                layer.innerHTML = `
                <div style="position:relative; width:100%; height:100%;">
                    <div class="floating-logo" style="top: 25px; left: 0;">
                        <div class="box-blank"></div><div style="background: #00c4d1;"></div><div style="background: #00c4d1;"></div>
                        <div style="background: #073a8c;"></div><div style="background: #0b57d0;"></div><div style="background: #00c4d1;"></div>
                    </div>
                </div>
            `;
                logoCont.appendChild(layer);
            }

            const topLogoLayer = document.createElement('div');
            topLogoLayer.className = 'text-layer top-layer';
            topLogoLayer.style.transform = `translateZ(${depth}px)`;
            topLogoLayer.innerHTML = `
            <div style="position:relative; width:100%; height:100%;">
                <div class="floating-logo" style="top: 25px; left: 0;">
                    <div class="box-blank"></div><div class="box-cyan"></div><div class="box-cyan"></div>
                    <div class="box-dark"></div><div class="box-blue"></div><div class="box-cyan"></div>
                </div>
            </div>
        `;
            logoCont.appendChild(topLogoLayer);
            fragment.appendChild(logoCont);
            container.appendChild(fragment);

            // Populate char data for scanners
            const letters = document.querySelectorAll('.letter-container');
            const containerLeft = container.offsetLeft;
            charData.length = 0;
            charElements.length = 0;
            letters.forEach((el, i) => {
                charData.push({
                    index: i,
                    x: (containerLeft + el.offsetLeft) - 300 - 50,
                    w: el.offsetWidth,
                    hit: false
                });
                charElements.push(el);
            });
        });

        

        // Grid Laser Scanner & Wave Collision Logic
        const grid = document.querySelector('.grid-bg');
        const scannerH = document.querySelector('.scanner-h');
        const scannerV = document.querySelector('.scanner-v');
        const textCont = document.getElementById('text-container');

        let scanY = -0.1;
        let scanX = -0.1;
        let textContHit = false;

        let gridH = window.innerHeight * 3;
        let gridW = window.innerWidth * 3;
        window.addEventListener('resize', () => {
            gridH = window.innerHeight * 3;
            gridW = window.innerWidth * 3;
        }, { passive: true });

        let waveData = [];
        let charData = [];
        let charElements = [];

        // Pre-calculate positions to prevent layout thrashing in the animation loop
        setTimeout(() => {
            const interactiveItems = document.querySelectorAll('.menu-item, .social-item');
            interactiveItems.forEach(el => {
                waveData.push({
                    el: el,
                    w: el.offsetWidth,
                    h: el.offsetHeight,
                    x: (el.offsetLeft - 300) - 50,
                    y: (el.offsetTop - 100),
                    hit: false
                });
            });
        }, 100);

        let isSheetOpen = false;

        function updateScanners() {
            if (!isSheetOpen) {
                scanY += 0.0015;
                if (scanY > 1.1) scanY = -0.1;

                scanX += 0.001;
                if (scanX > 1.1) scanX = -0.1;

                // GPU-accelerated transform instead of layout-triggering top/left
                scannerH.style.transform = `translate3d(0, ${scanY * gridH}px, 0)`;
                scannerV.style.transform = `translate3d(${scanX * gridW}px, 0, 0)`;

                const laserYLocal = (scanY * gridH) - (gridH / 2);
                const laserXLocal = (scanX * gridW) - (gridW / 2);

                // Text Container logic (Horizontal scanner lifts whole word)
                if (textCont) {
                    const elH = 200;
                    const elY = -100;
                    const hitH = laserYLocal > (elY - 80) && laserYLocal < (elY + elH + 80);
                    if (hitH !== textContHit) {
                        textContHit = hitH;
                        textCont.classList.toggle('wave-hit', hitH);
                    }
                }

                // Menu Items logic (Uses cached coordinates and state diffing for 60fps performance)
                for (let i = 0; i < waveData.length; i++) {
                    const wd = waveData[i];
                    const pad = 80;
                    const hitH = laserYLocal > (wd.y - pad) && laserYLocal < (wd.y + wd.h + pad);
                    const hitV = laserXLocal > (wd.x - pad) && laserXLocal < (wd.x + wd.w + pad);
                    const hit = hitH || hitV;

                    if (hit !== wd.hit) {
                        wd.hit = hit;
                        wd.el.classList.toggle('wave-hit', hit);
                    }
                }

                // Letters logic (Vertical scanner lifts individual letters)
                if (charData.length > 0) {
                    const charPad = 40;
                    for (let i = 0; i < charData.length; i++) {
                        const cd = charData[i];
                        const hitV = laserXLocal > (cd.x - charPad) && laserXLocal < (cd.x + cd.w + charPad);
                        if (hitV !== cd.hit) {
                            cd.hit = hitV;
                            charElements[i].classList.toggle('wave-hit-char', hitV);
                        }
                    }
                }
            }

            requestAnimationFrame(updateScanners);
        }
        requestAnimationFrame(updateScanners);

        // ═══════ Smooth Scroll — World Camera Zoom ═══════
        // Scales the entire #world (grid + scene) together, like a camera moving
        // forward/backward. Corner UI cards are outside #world so they stay fixed.

        // Bottom Sheet Logic
        const btnContactUs = document.getElementById('open-contact-sheet');
        const bsOverlay = document.getElementById('bs-overlay');
        const bsContainer = document.getElementById('bs-container');
        const bsDrag = document.getElementById('bs-drag');

        let coffeeAnimTimeout1, coffeeAnimTimeout2, coffeeAnimTimeout3;

        function openSheet(e) {
            if (e) e.preventDefault();
            isSheetOpen = true;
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
            }, 500); // 0.5s delay
        }

        function closeSheet() {
            isSheetOpen = false;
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
        }

        btnContactUs.addEventListener('click', openSheet);
        
        // Close on overlay click
        bsOverlay.addEventListener('click', (e) => {
            if (e.target === bsOverlay) closeSheet();
        });
        
        // Close on drag handle click
        bsDrag.addEventListener('click', closeSheet);




        const worldEl = document.getElementById('world');
        const MIN_SCALE = 0.8;
        const MAX_SCALE = 1.2;
        const LERP_SPEED = 0.09;

        let targetScale = 1.0;
        let currentScale = 1.0;
        let zoomRafId = null;

        function lerpZoom() {
            const diff = targetScale - currentScale;
            if (Math.abs(diff) < 0.0003) {
                currentScale = targetScale;
                zoomRafId = null;
                return;
            }
            currentScale += diff * LERP_SPEED;
            worldEl.style.transform = `scale(${currentScale})`;
            zoomValueEl.textContent = currentScale.toFixed(1) + '×';
            zoomRafId = requestAnimationFrame(lerpZoom);
        }

        const zoomIndicatorEl = document.getElementById('zoom-indicator');
        const zoomValueEl = document.getElementById('zoom-value');
        let zoomFadeTimer = null;

        function showZoomIndicator() {
            zoomIndicatorEl.classList.add('visible');
            clearTimeout(zoomFadeTimer);
            zoomFadeTimer = setTimeout(() => zoomIndicatorEl.classList.remove('visible'), 1800);
        }

        window.addEventListener('wheel', (e) => {
            if (isSheetOpen) {
                return; // Let normal scrolling happen inside bottom sheets
            }
            e.preventDefault();
            const delta = e.deltaMode === 1 ? e.deltaY * 20 : e.deltaY;
            // Scroll up = zoom in (scale grows), scroll down = zoom out (scale shrinks)
            targetScale -= delta * 0.001;
            targetScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, targetScale));
            showZoomIndicator();
            if (!zoomRafId) zoomRafId = requestAnimationFrame(lerpZoom);
        }, { passive: false });
    

        function openOurClients(e) {
            if (e) e.preventDefault();
            isSheetOpen = true;
            document.getElementById('ourClientSheetOverlay').classList.add('active');
            const sheet = document.getElementById('ourClientSheet');
            sheet.classList.add('active');
            
            setTimeout(() => {
                const sheetHeight = sheet.offsetHeight;
                const capsule = document.getElementById('bottom-capsule');
                capsule.style.transform = `translateX(-50%) translateY(-${sheetHeight + 20}px)`;
            }, 50);
        }
        function closeOurClients() {
            isSheetOpen = false;
            document.getElementById('ourClientSheetOverlay').classList.remove('active');
            document.getElementById('ourClientSheet').classList.remove('active');
            
            const capsule = document.getElementById('bottom-capsule');
            capsule.style.transform = `translateX(-50%) translateY(0)`;
        }