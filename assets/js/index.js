// Set current date
        const dateEl = document.getElementById('current-date');
        const today = new Date();
        const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
        dateEl.textContent = `${days[today.getDay()]}, ${today.getDate()} ${months[today.getMonth()]} ${today.getFullYear()}`;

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
            const textStr = 'iCarft';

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

            letterMetrics.forEach((metric, idx) => {
                const letterCont = document.createElement('div');
                letterCont.className = `letter-container char-${idx}`;
                letterCont.style.left = `${metric.left}px`;
                letterCont.style.width = `${metric.width}px`;

                const maskPosX = -metric.left;
                // Use &quot; instead of " to prevent breaking style attributes when setting innerHTML
                const maskStyle = `
                    -webkit-mask-image: url(&quot;data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 140 50'%3E%3Cpath d='M 0 50 Q 70 38 140 15 Q 70 44 0 50 Z' fill='black' /%3E%3C/svg%3E&quot;), linear-gradient(black, black);
                    -webkit-mask-position: ${maskPosX}px calc(100% - 35px), 0 0;
                    -webkit-mask-size: 140px 50px, 100% 100%;
                    -webkit-mask-repeat: no-repeat;
                    -webkit-mask-composite: destination-out;
                    mask-composite: exclude;
                `;

                const shadow = document.createElement('div');
                shadow.className = 'text-layer shadow-layer';
                shadow.innerHTML = `<span style="letter-spacing: 0.05em; color: transparent; text-shadow: 0px 0px 20px rgba(239, 68, 68, 0.6), -30px 30px 50px rgba(252, 165, 165, 0.4), 20px -20px 50px rgba(153, 27, 27, 0.3);">${metric.char}</span>`;
                letterCont.appendChild(shadow);

                for (let i = 1; i < depth; i++) {
                    const layer = document.createElement('div');
                    layer.className = 'text-layer';
                    layer.style.transform = `translateZ(${i}px)`;

                    const progress = i / depth;
                    const bgSize = `${wordWidth * 3}px 100%`;
                    const bgPosX = -metric.left + (progress * wordWidth * 1.2);
                    const bgStyle = `background: linear-gradient(90deg, #991b1b 0%, #ef4444 50%, #991b1b 100%); background-size: ${bgSize}; background-position: ${bgPosX}px 0; -webkit-background-clip: text; color: transparent; display: inline-block;`;

                    layer.innerHTML = `
                    <div style="position:relative; display:flex; justify-content:center; align-items:center; width:100%; height:100%;">
                        <span style="${bgStyle} ${maskStyle} letter-spacing: 0.05em; display:inline-block;">${metric.char}</span>
                    </div>
                `;
                    letterCont.appendChild(layer);
                }

                const topLayer = document.createElement('div');
                let extraClass = '';
                if (idx === 1 || idx === 3) extraClass = 'glitch-layer';
                topLayer.className = `text-layer top-layer ${extraClass}`;
                topLayer.style.transform = `translateZ(${depth}px)`;

                let topStyle = metric.char === 'i' ? `background: linear-gradient(to bottom, #fca5a5 0%, #fca5a5 32%, #ef4444 32%, #ef4444 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent;` : `color: #ef4444;`;

                topLayer.innerHTML = `
                <div style="position:relative; display:flex; justify-content:center; align-items:center; width:100%; height:100%;">
                    <span style="${topStyle} ${maskStyle} letter-spacing: 0.05em; display:inline-block;">${metric.char}</span>
                </div>
            `;
                letterCont.appendChild(topLayer);
                
                // Add extreme jump to C and r
                if (metric.char.toLowerCase() === 'c' || metric.char.toLowerCase() === 'r') {
                    letterCont.classList.add('extreme-jump');
                }

                // Make some letters completely broken
                if (idx === 2 || idx === 4) {
                    letterCont.classList.add('broken-char');
                }

                // Add tiny playing/fixing bots on some letters
                if (idx === 1 || idx === 4) {
                    const bot = document.createElement('div');
                    bot.className = 'bot-worker';
                    bot.style.top = '10px';
                    bot.style.left = idx === 1 ? '50px' : '30px';
                    bot.innerHTML = `
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2a2 2 0 0 1 2 2v2h3a2 2 0 0 1 2 2v2h2a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-2v2a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-2H3a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h2V8a2 2 0 0 1 2-2h3V4a2 2 0 0 1 2-2zm-3 8a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm6 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"/>
                        </svg>
                        <div class="bot-spark"></div>
                    `;
                    letterCont.appendChild(bot);
                }

                container.appendChild(letterCont);
            });

            // Under construction banner
            const banner = document.createElement('div');
            banner.className = 'under-construction-banner';
            banner.textContent = 'THE WBE IS UDENR CNOTSRUCTION';
            container.appendChild(banner);

            // Add independent container for floating logo
            const lastMetric = letterMetrics[letterMetrics.length - 1];
            const logoCont = document.createElement('div');
            logoCont.className = 'letter-container char-logo';
            logoCont.style.left = `${lastMetric.left + lastMetric.width}px`;
            logoCont.style.width = `46px`; // Width of the 3x2 grid logo

            const logoShadow = document.createElement('div');
            logoShadow.className = 'text-layer shadow-layer';
            logoCont.appendChild(logoShadow);

            for (let i = 1; i < depth; i++) {
                const layer = document.createElement('div');
                layer.className = 'text-layer';
                layer.style.transform = `translateZ(${i}px)`;
                layer.innerHTML = `
                <div style="position:relative; width:100%; height:100%;">
                    <div class="floating-logo" style="top: 25px; left: 0;">
                        <div class="box-blank"></div><div style="background: #fca5a5;"></div><div style="background: #fca5a5;"></div>
                        <div style="background: #073a8c;"></div><div style="background: #991b1b;"></div><div style="background: #fca5a5;"></div>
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
            container.appendChild(logoCont);

            // 3D City Builder Factory
            /* OLD BUILDINGS + ROADS JS (PRESERVED)
            const createBuilding = ...
            const createRoad = ...
            createRoad('h', ...); createRoad('v', ...);
            createBuilding('hq', ...); createBuilding('datacenter', ...);
            createBuilding('park', ...); createBuilding('tower', ...);
            createBuilding('solar', ...); createBuilding('helipad', ...);
            createBuilding('factory', ...);
            END OLD BUILDINGS JS */

            // ═══════════════════════════════════════════
            // TEAMWORK ROOMS - Isometric Floating Platforms
            // ═══════════════════════════════════════════

            function createPlatform(left, top, w, h, thickness, zHeight) {
                return `<div class="platform" style="position:absolute; left:${left}px; top:${top}px; width:${w}px; height:${h}px; transform:translateZ(${zHeight}px); transform-style:preserve-3d;">
                    <div class="plat-face plat-top" style="width:${w}px; height:${h}px;"></div>
                    <div class="plat-face plat-front" style="width:${w}px; height:${thickness}px; top:${h}px;"></div>
                    <div class="plat-face plat-right" style="width:${thickness}px; height:${h}px; left:${w}px;"></div>
                    <div class="plat-face plat-left" style="width:${thickness}px; height:${h}px; left:${-thickness}px;"></div>
                    <div class="plat-face plat-back" style="width:${w}px; height:${thickness}px; top:${-thickness}px;"></div>
                </div>`;
            }

            function createDesk(left, top, w, h, dh) {
                return `<div class="furniture desk" style="position:absolute; left:${left}px; top:${top}px; transform:translateZ(${dh+1}px); transform-style:preserve-3d;">
                    <div class="fur-face d-top" style="width:${w}px; height:${h}px;"></div>
                    <div class="fur-face d-front" style="width:${w}px; height:15px; top:${h}px;"></div>
                    <div class="fur-face d-right" style="width:15px; height:${h}px; left:${w}px;"></div>
                    <div class="fur-face d-left" style="width:15px; height:${h}px; left:-15px;"></div>
                </div>`;
            }

            function createMonitor(left, top, w, h, zBase) {
                return `<div class="furniture monitor" style="position:absolute; left:${left}px; top:${top}px; transform:translateZ(${zBase+16}px) rotateX(-90deg); transform-origin:bottom center; transform-style:preserve-3d;">
                    <div class="fur-face m-screen" style="width:${w}px; height:${h}px;">
                        <div class="m-code"></div>
                    </div>
                </div>`;
            }

            function createChair(left, top, zBase) {
                return `<div class="furniture chair" style="position:absolute; left:${left}px; top:${top}px; transform:translateZ(${zBase+1}px); transform-style:preserve-3d;">
                    <div class="fur-face ch-seat" style="width:20px; height:20px;"></div>
                    <div class="fur-face ch-back" style="width:20px; height:18px; top:-2px;"></div>
                </div>`;
            }

            function createRoom(posLeft, posTop, platW, platH, thickness, zHeight, roomNum, roomTitle, roomDesc, furnitureHtml, menuItem) {
                const el = document.createElement('div');
                el.className = 'room-platform';
                el.style.left = `${posLeft}px`;
                el.style.top = `${posTop}px`;

                // Shadow
                const shadowHtml = `<div class="plat-shadow" style="width:${platW*0.9}px; height:${platH*0.5}px; left:${platW*0.05}px; top:${platH*0.8}px;"></div>`;

                // Platform
                const platHtml = createPlatform(0, 0, platW, platH, thickness, zHeight);

                // Label
                const labelHtml = `<div class="room-label" style="left:${platW+20}px; top:${platH - 30}px; transform:translateZ(${zHeight+20}px) rotateZ(-25deg) rotateX(-50deg); transform-origin:center center;">
                    <span class="room-number">${roomNum}</span>
                    <span class="room-title">${roomTitle}</span>
                    <span class="room-desc">${roomDesc}</span>
                </div>`;

                // Menu item floating above
                const menuHtml = menuItem ? `<div style="position:absolute; left:${platW/2 - 60}px; top:${-40}px; transform:translateZ(${zHeight+80}px); transform-style:preserve-3d; pointer-events:none;">${menuItem}</div>` : '';

                el.innerHTML = shadowHtml + platHtml + furnitureHtml + labelHtml + menuHtml;
                container.parentElement.insertBefore(el, container);
            }

            // ── Room 1: Creativity Room (bottom-right, lowest) ──
            createRoom(550, 350, 350, 280, 25, 5, '1', 'Creativity room', 'Tempat ide-ide kreatif lahir dan berkembang bersama tim.', `
                <div style="position:absolute; transform:translateZ(6px); transform-style:preserve-3d;">
                    ${createDesk(30, 40, 70, 45, 5)}
                    ${createMonitor(40, 35, 45, 30, 5)}
                    ${createChair(45, 95, 5)}
                    <div class="furniture sofa" style="position:absolute; left:160px; top:180px; transform:translateZ(6px); transform-style:preserve-3d;">
                        <div class="fur-face so-seat" style="width:70px; height:35px;"></div>
                        <div class="fur-face so-back" style="width:70px; height:20px; top:-2px;"></div>
                    </div>
                    <div class="furniture plant" style="position:absolute; left:310px; top:30px; transform:translateZ(6px); transform-style:preserve-3d;">
                        <div class="fur-face pot" style="width:18px; height:18px;"></div>
                        <div class="fur-face leaves-ball" style="width:28px; height:28px; left:-5px; top:-24px;"></div>
                    </div>
                    <div class="furniture" style="position:absolute; left:250px; top:60px; transform:translateZ(6px) rotateX(-90deg); transform-origin:bottom center; transform-style:preserve-3d;">
                        <div class="fur-face wb-board" style="width:60px; height:50px; background:white; border:3px solid #94a3b8;">
                            <div style="margin:8px;">
                                <div style="height:2px; background:#3b82f6; margin-bottom:4px; width:70%; border-radius:1px;"></div>
                                <div style="height:2px; background:#f97316; margin-bottom:4px; width:50%; border-radius:1px;"></div>
                                <div style="height:2px; background:#22c55e; width:80%; border-radius:1px;"></div>
                            </div>
                        </div>
                    </div>
                </div>
            `, `<a href="#" class="menu-item" style="--rz: -8deg;"><span class="menu-indicator"></span>Cnotact Su</a>`);

            // ── Room 2: Sound Design Room (top-right, mid height) ──
            createRoom(650, -450, 340, 260, 25, 80, '2', 'Sound design room', 'Studio audio dan sound engineering untuk konten kreatif.', `
                <div style="position:absolute; transform:translateZ(81px); transform-style:preserve-3d;">
                    ${createDesk(40, 50, 70, 45, 80)}
                    ${createMonitor(50, 42, 45, 30, 80)}
                    ${createChair(55, 105, 80)}
                    <div class="furniture speaker" style="position:absolute; left:260px; top:30px; transform:translateZ(81px); transform-style:preserve-3d;">
                        <div class="fur-face sp-body" style="width:35px; height:50px;"></div>
                        <div class="fur-face sp-cone" style="width:20px; height:20px; left:7px; top:8px;"></div>
                    </div>
                    <div class="furniture speaker" style="position:absolute; left:290px; top:100px; transform:translateZ(81px); transform-style:preserve-3d;">
                        <div class="fur-face sp-body" style="width:30px; height:40px;"></div>
                        <div class="fur-face sp-cone" style="width:16px; height:16px; left:7px; top:6px;"></div>
                    </div>
                    ${createDesk(150, 130, 70, 45, 80)}
                    ${createMonitor(160, 122, 45, 30, 80)}
                    ${createChair(165, 185, 80)}
                </div>
            `, `<a href="#" class="menu-item" style="--rz: 15deg;"><span class="menu-indicator"></span>Ptrofolio</a>`);

            // ── Room 3: Development Room (left-center, mid-high) ──
            createRoom(-700, -200, 380, 300, 25, 50, '3', 'Dev room', 'Ruang kerja developer full-stack untuk membangun produk.', `
                <div style="position:absolute; transform:translateZ(51px); transform-style:preserve-3d;">
                    ${createDesk(30, 40, 75, 45, 50)}
                    ${createMonitor(40, 32, 50, 35, 50)}
                    ${createChair(48, 95, 50)}
                    ${createDesk(150, 60, 75, 45, 50)}
                    ${createMonitor(160, 52, 50, 35, 50)}
                    ${createChair(168, 115, 50)}
                    ${createDesk(270, 80, 75, 45, 50)}
                    ${createMonitor(280, 72, 50, 35, 50)}
                    ${createChair(288, 135, 50)}
                    <div class="furniture plant" style="position:absolute; left:340px; top:20px; transform:translateZ(51px); transform-style:preserve-3d;">
                        <div class="fur-face pot" style="width:16px; height:16px;"></div>
                        <div class="fur-face leaves-ball" style="width:24px; height:24px; left:-4px; top:-20px;"></div>
                    </div>
                </div>
            `, `<a href="index.html" class="menu-item" style="--rz: 5deg;"><span class="menu-indicator"></span>Hotsing Pircing</a>`);

            // ── Room 4: UI/UX Design Room (top-left, highest) ──
            createRoom(-550, -600, 360, 280, 25, 120, '4', 'UI/UX design room', 'Tempat mendesain antarmuka dan pengalaman pengguna terbaik.', `
                <div style="position:absolute; transform:translateZ(121px); transform-style:preserve-3d;">
                    ${createDesk(40, 40, 75, 45, 120)}
                    ${createMonitor(50, 32, 50, 35, 120)}
                    ${createChair(58, 95, 120)}
                    ${createDesk(170, 60, 75, 45, 120)}
                    ${createMonitor(180, 52, 50, 35, 120)}
                    ${createChair(188, 115, 120)}
                    <div class="furniture bookshelf" style="position:absolute; left:20px; top:150px; transform:translateZ(121px); transform-style:preserve-3d;">
                        <div class="fur-face bs-body" style="width:50px; height:60px;"></div>
                        <div class="fur-face bs-front" style="width:50px; height:15px; top:60px;"></div>
                        <div class="fur-face bs-right" style="width:15px; height:60px; left:50px;"></div>
                    </div>
                    <div class="furniture plant" style="position:absolute; left:310px; top:220px; transform:translateZ(121px); transform-style:preserve-3d;">
                        <div class="fur-face pot" style="width:16px; height:16px;"></div>
                        <div class="fur-face leaves-ball" style="width:24px; height:24px; left:-4px; top:-20px;"></div>
                    </div>
                </div>
            `, `<a href="#" class="menu-item" style="--rz: -10deg;"><span class="menu-indicator"></span>Bnearda</a>`);

            // ── Room 5: Brainstorming Room (bottom-left) ──
            createRoom(-650, 250, 340, 260, 25, 30, '5', 'Brainstorming room', 'Ruang diskusi tim untuk sesi brainstorming dan ideasi.', `
                <div style="position:absolute; transform:translateZ(31px); transform-style:preserve-3d;">
                    <div class="furniture" style="position:absolute; left:120px; top:90px; transform:translateZ(31px); transform-style:preserve-3d;">
                        <div class="fur-face" style="width:90px; height:70px; background:#fef3c7; border:1px solid #fbbf24; border-radius:50%;"></div>
                    </div>
                    ${createChair(100, 170, 30)}
                    ${createChair(200, 170, 30)}
                    ${createChair(100, 70, 30)}
                    ${createChair(200, 70, 30)}
                    <div class="furniture" style="position:absolute; left:270px; top:50px; transform:translateZ(31px) rotateX(-90deg); transform-origin:bottom center; transform-style:preserve-3d;">
                        <div class="fur-face wb-board" style="width:60px; height:50px; background:white; border:3px solid #94a3b8;">
                            <div style="margin:8px;">
                                <div style="height:2px; background:#ef4444; margin-bottom:4px; width:60%; border-radius:1px;"></div>
                                <div style="height:2px; background:#3b82f6; margin-bottom:4px; width:80%; border-radius:1px;"></div>
                                <div style="height:2px; background:#facc15; width:40%; border-radius:1px;"></div>
                            </div>
                        </div>
                    </div>
                    <div class="furniture plant" style="position:absolute; left:30px; top:30px; transform:translateZ(31px); transform-style:preserve-3d;">
                        <div class="fur-face pot" style="width:16px; height:16px;"></div>
                        <div class="fur-face leaves-ball" style="width:24px; height:24px; left:-4px; top:-20px;"></div>
                    </div>
                </div>
            `, `<a href="#" class="menu-item" style="--rz: 8deg;"><span class="menu-indicator"></span>Bouat</a>`);

            // ── Connecting Steps ──
            function createSteps(fromX, fromY, toX, toY, numSteps, fromZ, toZ) {
                const stepsEl = document.createElement('div');
                stepsEl.className = 'steps';
                stepsEl.style.cssText = 'position:absolute; left:0; top:0; transform-style:preserve-3d;';
                let html = '';
                for (let i = 0; i < numSteps; i++) {
                    const t = i / (numSteps - 1);
                    const x = fromX + (toX - fromX) * t;
                    const y = fromY + (toY - fromY) * t;
                    const z = fromZ + (toZ - fromZ) * t;
                    html += `<div class="step" style="position:absolute; left:${x}px; top:${y}px; transform:translateZ(${z}px);">
                        <div class="step-top" style="width:40px; height:20px;"></div>
                    </div>`;
                }
                stepsEl.innerHTML = html;
                container.parentElement.insertBefore(stepsEl, container);
            }

            // Steps between platforms
            createSteps(-310, 200, -400, 250, 5, 30, 50);   // Room5 → Room3
            createSteps(-350, -250, -400, -350, 5, 50, 80);  // Room3 → Room2  
            createSteps(-500, -350, -500, -450, 5, 50, 120); // Room3 → Room4
            createSteps(500, 350, 550, 350, 4, 5, 30);       // Room1 → center

            // Remaining floating menu items
            (function() {
                // Intrenshpi floating near bottom
                const mi1 = document.createElement('div');
                mi1.className = 'room-platform';
                mi1.style.left = '200px';
                mi1.style.top = '550px';
                mi1.innerHTML = `<div style="transform:translateZ(50px); transform-style:preserve-3d; pointer-events:none;"><a href="#" class="menu-item" style="--rz: -5deg;"><span class="menu-indicator"></span>Intrenshpi</a></div>`;
                container.parentElement.insertBefore(mi1, container);

                // Oru Clinet floating near top-center
                const mi2 = document.createElement('div');
                mi2.className = 'room-platform';
                mi2.style.left = '250px';
                mi2.style.top = '-550px';
                mi2.innerHTML = `<div style="transform:translateZ(100px); transform-style:preserve-3d; pointer-events:none;"><a href="#" class="menu-item" style="--rz: -14deg;"><span class="menu-indicator"></span>Oru Clinet</a></div>`;
                container.parentElement.insertBefore(mi2, container);
            })();

            // Populate char data for scanners
            const letters = document.querySelectorAll('.letter-container');
            const containerLeft = container.offsetLeft;
            charData.length = 0;
            charElements.length = 0;
            const isMobileView = window.innerWidth <= 768;
            const marginOffset = isMobileView ? 0 : -50;
            
            letters.forEach((el, i) => {
                charData.push({
                    index: i,
                    x: (containerLeft + el.offsetLeft) - 300 + marginOffset,
                    w: el.offsetWidth
                });
                charElements.push(el);
            });
        });

        // Terminal Typing Effect
        const lines = [
            "> Initializing iCraft Engine...",
            "> Loading dependencies...",
            "> Compiling robust architectures...",
            "> FTAL: Mmoery croruption dteected.",
            "> ERORR: Cnonection Lsot..."
        ];
        let currentLine = 0;
        let currentChar = 0;
        const terminalEl = document.getElementById('typing-text');

        function typeText() {
            if (currentLine < lines.length) {
                if (currentChar < lines[currentLine].length) {
                    let currentHtml = lines.slice(0, currentLine).join('<br>');
                    if (currentLine > 0) currentHtml += '<br>';
                    currentHtml += lines[currentLine].substring(0, currentChar + 1);
                    terminalEl.innerHTML = currentHtml + '<span class="terminal-cursor"></span>';
                    currentChar++;
                    setTimeout(typeText, Math.random() * 50 + 30);
                } else {
                    currentLine++;
                    currentChar = 0;
                    setTimeout(typeText, 400);
                }
            }
        }
        setTimeout(typeText, 1000);

        // Grid Laser Scanner & Wave Collision Logic
        const grid = document.querySelector('.grid-bg');
        const scannerH = document.querySelector('.scanner-h');
        const scannerV = document.querySelector('.scanner-v');

        let scanY = -0.1;
        let scanX = -0.1;

        let waveData = [];
        let charData = [];
        let charElements = [];

        // Pre-calculate positions to prevent layout thrashing in the animation loop
        setTimeout(() => {
            const isMobileView = window.innerWidth <= 768;
            const marginOffset = isMobileView ? 0 : -50;
            
            const interactiveItems = document.querySelectorAll('.menu-item, .social-item');
            interactiveItems.forEach(el => {
                waveData.push({
                    el: el,
                    w: el.offsetWidth,
                    h: el.offsetHeight,
                    x: (el.offsetLeft - 300) + marginOffset,
                    y: (el.offsetTop - 100)
                });
            });
        }, 100);

        function updateScanners() {
            scanY += 0.0015;
            if (scanY > 1.1) scanY = -0.1;

            scanX += 0.001;
            if (scanX > 1.1) scanX = -0.1;

            const gridH = window.innerHeight * 3;
            const gridW = window.innerWidth * 3;

            // Optimize: Use hardware-accelerated translate3d
            // We add 3x offset because .grid-bg top/left was expanded from -100% to -400% in CSS
            const offsetY = window.innerHeight * 3;
            const offsetX = window.innerWidth * 3;
            
            scannerH.style.transform = `translate3d(0, ${(scanY * gridH) + offsetY}px, 0)`;
            scannerV.style.transform = `translate3d(${(scanX * gridW) + offsetX}px, 0, 0)`;

            const laserYLocal = (scanY * gridH) - (gridH / 2);
            const laserXLocal = (scanX * gridW) - (gridW / 2);

            // Text Container logic (Horizontal scanner lifts whole word)
            const textCont = document.getElementById('text-container');
            if (textCont) {
                const elH = 200;
                const elY = -100;
                const hitH = laserYLocal > (elY - 80) && laserYLocal < (elY + elH + 80);
                if (hitH) textCont.classList.add('wave-hit');
                else textCont.classList.remove('wave-hit');
            }

            // Menu Items logic (Uses cached coordinates for 60fps performance)
            waveData.forEach(wd => {
                const pad = 80;
                const hitH = laserYLocal > (wd.y - pad) && laserYLocal < (wd.y + wd.h + pad);
                const hitV = laserXLocal > (wd.x - pad) && laserXLocal < (wd.x + wd.w + pad);

                if (hitH || hitV) wd.el.classList.add('wave-hit');
                else wd.el.classList.remove('wave-hit');
            });

            // Letters logic (Vertical scanner lifts individual letters)
            if (charData.length > 0) {
                const charPad = 40;
                charData.forEach((cd, i) => {
                    const hitV = laserXLocal > (cd.x - charPad) && laserXLocal < (cd.x + cd.w + charPad);
                    if (hitV) charElements[i].classList.add('wave-hit-char');
                    else charElements[i].classList.remove('wave-hit-char');
                });
            }

            requestAnimationFrame(updateScanners);
        }
        requestAnimationFrame(updateScanners);

        // ═══════ Smooth Scroll — World Camera Zoom & Pan ═══════
        // Scales and pans the entire #world (grid + scene) together.
        const worldEl = document.getElementById('world');
        const isMobile = window.innerWidth <= 768;
        const MIN_SCALE = isMobile ? 0.4 : 0.7;
        const MAX_SCALE = 1.5;
        const LERP_SPEED = 0.09;

        let targetScale = isMobile ? 0.7 : 1.0;
        let currentScale = targetScale;
        
        let targetX = 0;
        let targetY = 0;
        let currentX = 0;
        let currentY = 0;

        let zoomRafId = null;
        let isDragging = false;
        let startClientX = 0;
        let startClientY = 0;

        // Set initial cursor style
        worldEl.style.cursor = 'grab';

        // Initial setup for scale
        worldEl.style.transform = `translate(${currentX}px, ${currentY}px) scale(${currentScale})`;

        function updateCamera() {
            const diffScale = targetScale - currentScale;
            const diffX = targetX - currentX;
            const diffY = targetY - currentY;
            
            const needsUpdate = Math.abs(diffScale) > 0.0003 || Math.abs(diffX) > 0.1 || Math.abs(diffY) > 0.1;
            
            if (!needsUpdate) {
                currentScale = targetScale;
                currentX = targetX;
                currentY = targetY;
                zoomRafId = null;
                return;
            }
            
            currentScale += diffScale * LERP_SPEED;
            currentX += diffX * LERP_SPEED;
            currentY += diffY * LERP_SPEED;
            
            worldEl.style.transform = `translate(${currentX}px, ${currentY}px) scale(${currentScale})`;
            if (zoomValueEl) zoomValueEl.textContent = currentScale.toFixed(1) + '×';
            
            zoomRafId = requestAnimationFrame(updateCamera);
        }

        const zoomIndicatorEl = document.getElementById('zoom-indicator');
        const zoomValueEl = document.getElementById('zoom-value');
        let zoomFadeTimer = null;

        function showZoomIndicator() {
            if(!zoomIndicatorEl) return;
            zoomIndicatorEl.classList.add('visible');
            clearTimeout(zoomFadeTimer);
            zoomFadeTimer = setTimeout(() => zoomIndicatorEl.classList.remove('visible'), 1800);
        }

        // --- Zooming ---
        window.addEventListener('wheel', (e) => {
            if (e.target.closest('.corner-card') || e.target.closest('#bottom-capsule')) return;
            e.preventDefault();
            const delta = e.deltaMode === 1 ? e.deltaY * 20 : e.deltaY;
            targetScale -= delta * 0.001;
            targetScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, targetScale));
            showZoomIndicator();
            if (!zoomRafId) zoomRafId = requestAnimationFrame(updateCamera);
        }, { passive: false });

        // --- Drag to Pan & Pinch to Zoom ---
        let initialPinchDistance = null;
        let initialTargetScale = 1.0;

        function getPinchDistance(e) {
            return Math.hypot(
                e.touches[0].clientX - e.touches[1].clientX,
                e.touches[0].clientY - e.touches[1].clientY
            );
        }

        function startDrag(e) {
            // Ignore if clicking on UI cards
            if (e.target.closest('.corner-card') || e.target.closest('#bottom-capsule') || e.target.closest('#jumpscare-popup')) return;
            
            if (e.touches && e.touches.length === 2) {
                isDragging = false;
                initialPinchDistance = getPinchDistance(e);
                initialTargetScale = targetScale;
                return;
            }

            isDragging = true;
            initialPinchDistance = null;
            const clientX = e.touches ? e.touches[0].clientX : e.clientX;
            const clientY = e.touches ? e.touches[0].clientY : e.clientY;
            
            startClientX = clientX - targetX;
            startClientY = clientY - targetY;
            
            worldEl.style.cursor = 'grabbing';
        }

        function moveDrag(e) {
            if (e.touches && e.touches.length === 2) {
                if (e.cancelable) e.preventDefault();
                
                // Fallback initialization if startDrag missed the 2-finger event timing
                if (!initialPinchDistance) {
                    initialPinchDistance = getPinchDistance(e);
                    initialTargetScale = targetScale;
                    return;
                }
                
                const currentDistance = getPinchDistance(e);
                const scaleRatio = currentDistance / initialPinchDistance;
                targetScale = initialTargetScale * scaleRatio;
                targetScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, targetScale));
                
                if (zoomValueEl) zoomValueEl.textContent = targetScale.toFixed(1) + '×';
                showZoomIndicator();
                
                if (!zoomRafId) zoomRafId = requestAnimationFrame(updateCamera);
                return;
            }

            if (!isDragging) return;
            const clientX = e.touches ? e.touches[0].clientX : e.clientX;
            const clientY = e.touches ? e.touches[0].clientY : e.clientY;
            
            let newTargetX = clientX - startClientX;
            let newTargetY = clientY - startClientY;
            
            // Map Bounds to prevent getting lost
            const BOUND_X = 600; // Tighter bounds so the laser is still visible
            const BOUND_Y = 400;
            targetX = Math.max(-BOUND_X, Math.min(BOUND_X, newTargetX));
            targetY = Math.max(-BOUND_Y, Math.min(BOUND_Y, newTargetY));
            
            if (!zoomRafId) zoomRafId = requestAnimationFrame(updateCamera);
        }

        function endDrag(e) {
            if (e && e.touches && e.touches.length < 2) {
                initialPinchDistance = null;
            }
            isDragging = false;
            worldEl.style.cursor = 'grab';
        }

        window.addEventListener('mousedown', startDrag);
        window.addEventListener('mousemove', moveDrag);
        window.addEventListener('mouseup', endDrag);
        window.addEventListener('mouseleave', endDrag);

        window.addEventListener('touchstart', startDrag, { passive: false });
        window.addEventListener('touchmove', moveDrag, { passive: false });
        window.addEventListener('touchend', endDrag);
        window.addEventListener('touchcancel', endDrag);

        // Easter Egg Interactions
        const dontClickText = document.getElementById('dont-click-text');
        const popup = document.getElementById('jumpscare-popup');
        const popupText = document.getElementById('popup-text');
        const popupBtn1 = document.getElementById('popup-btn1');
        const jumpscareImg = document.getElementById('jumpscare-img');
        const jumpscareAudio = document.getElementById('jumpscare-audio');

        let clickStage = 0;

        if (dontClickText) {
            dontClickText.addEventListener('click', () => {
                popup.style.display = 'flex';
            });
        }

        popupBtn1.addEventListener('click', () => {
            if (clickStage === 0) {
                popupText.textContent = 'nakal banget ye lu!';
                popupBtn1.textContent = 'yauda pencet ini';
                clickStage = 1;
            } else if (clickStage === 1) {
                // Trigger Jumpscare
                document.getElementById('popup-content').style.display = 'none';
                jumpscareImg.style.display = 'block';
                jumpscareAudio.play();
                
                // Let the audio play, don't close it automatically so they suffer :)
            }
        });

        // Intercept all links and buttons except Instagram and Jumpscare button
        document.addEventListener('click', (e) => {
            const el = e.target.closest('a, button');
            if (!el) return;

            // Allow Instagram
            if (el.tagName.toLowerCase() === 'a' && el.href && el.href.includes('instagram.com')) {
                return;
            }

            // Allow jumpscare button
            if (el.id === 'popup-btn1') {
                return;
            }

            // Prevent default navigation
            e.preventDefault();
            e.stopPropagation();

            // Show WIP popup
            const wipPopup = document.getElementById('wip-popup');
            if (wipPopup) {
                wipPopup.style.display = 'block';
                // Trigger reflow to restart CSS transition
                void wipPopup.offsetWidth;
                wipPopup.style.opacity = '1';
                
                setTimeout(() => {
                    wipPopup.style.opacity = '0';
                    setTimeout(() => {
                        wipPopup.style.display = 'none';
                    }, 300); // Wait for transition
                }, 2000); // Show for 2 seconds
            }
        }, { capture: true });