import re

with open('/Users/icad/pricelist/index.html', 'r') as f:
    content = f.read()

# 1. Revert CSS
css_start = "/* ═══════ GAME HUD UI ═══════ */"
css_end = "/* Bottom Sheet Modal */"

original_css = """/* Enhanced Corner UI */
        .corner-card {
            position: absolute;
            z-index: 10;
            font-family: 'Inter', sans-serif;
        }

        .stat-row {
            display: flex;
            gap: 20px;
            margin-top: 16px;
        }

        .stat-box {
            text-align: center;
        }

        .stat-value {
            font-size: 22px;
            font-weight: 700;
            color: #0f172a;
            font-family: 'Fredoka', sans-serif;
            line-height: 1;
        }

        .stat-label {
            font-size: 10px;
            color: #94a3b8;
            text-transform: uppercase;
            letter-spacing: 1px;
            margin-top: 4px;
            font-weight: 600;
        }

        .tech-badges {
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
            margin-top: 12px;
        }

        .tech-badge {
            font-size: 10px;
            font-weight: 600;
            padding: 4px 10px;
            border-radius: 20px;
            letter-spacing: 0.5px;
            font-family: 'JetBrains Mono', monospace;
        }

        .pulse-dot {
            display: inline-block;
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: #22c55e;
            margin-right: 6px;
            animation: pulse-glow 2s ease-in-out infinite;
            vertical-align: middle;
        }

        @keyframes pulse-glow {

            0%,
            100% {
                box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.5);
            }

            50% {
                box-shadow: 0 0 0 6px rgba(34, 197, 94, 0);
            }
        }

        .mini-graph {
            display: flex;
            align-items: flex-end;
            gap: 2px;
            height: 30px;
            margin-top: 8px;
        }

        .mini-graph .bar {
            width: 4px;
            border-radius: 2px;
            background: linear-gradient(to top, #1472FF, #00f0ff);
            animation: bar-grow 1.5s ease-out forwards;
        }

        @keyframes bar-grow {
            from {
                height: 0;
            }
        }
        
        .terminal-box {
            background: rgba(15, 23, 42, 0.95);
            backdrop-filter: blur(10px);
            border-radius: 12px;
            padding: 16px;
            width: 280px;
            border: 1px solid rgba(255, 255, 255, 0.1);
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
        }

        .terminal-header {
            display: flex;
            align-items: center;
            margin-bottom: 12px;
            padding-bottom: 12px;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .terminal-header span {
            width: 10px;
            height: 10px;
            border-radius: 50%;
            margin-right: 6px;
        }

        .terminal-header span:nth-child(1) {
            background: #ef4444;
        }

        .terminal-header span:nth-child(2) {
            background: #f59e0b;
        }

        .terminal-header span:nth-child(3) {
            background: #22c55e;
        }

        .terminal-content {
            font-family: 'JetBrains Mono', monospace;
            font-size: 11px;
            line-height: 1.6;
            color: #a5b4fc;
            min-height: 60px;
        }

        .zoom-controls {
            position: absolute;
            bottom: 36px;
            left: 50%;
            transform: translateX(-50%);
            display: flex;
            align-items: center;
            gap: 12px;
            background: rgba(255, 255, 255, 0.9);
            padding: 8px 16px;
            border-radius: 20px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
            z-index: 10;
        }

        #zoom-value {
            font-family: 'JetBrains Mono', monospace;
            font-size: 12px;
            font-weight: 500;
            color: #0f172a;
        }

        #zoom-icon {
            color: #64748b;
            font-size: 14px;
        }
        
        #bottom-capsule {
            position: fixed;
            bottom: 36px;
            left: 50%;
            transform: translateX(-50%);
            display: flex;
            gap: 12px;
            z-index: 100;
            transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        
        /* Hide capsule when bottom sheet is open */
        body.sheet-open #bottom-capsule {
            transform: translateX(-50%) translateY(-330px);
            opacity: 1;
            pointer-events: auto;
        }

        .capsule-btn {
            background: rgba(255, 255, 255, 0.85);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(0, 0, 0, 0.05);
            border-radius: 999px;
            padding: 12px 24px;
            display: flex;
            align-items: center;
            gap: 10px;
            font-size: 14px;
            font-weight: 600;
            color: #111111;
            text-decoration: none;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
            transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .capsule-btn svg { width: 18px; height: 18px; }
        .capsule-btn:hover {
            transform: translateY(-4px);
            box-shadow: 0 15px 35px rgba(20, 114, 255, 0.15);
        }
        .btn-market { color: #1472FF; }
        .btn-coffee { color: #f97316; }

        """

css_start_idx = content.find(css_start)
css_end_idx = content.find(css_end)
content = content[:css_start_idx] + original_css + content[css_end_idx:]

# 2. Revert HTML elements
html_start = "<!-- ═══════ TOP-LEFT: Player Profile HUD ═══════ -->"
html_end = "<!-- Bottom Sheet Overlay -->"

original_html = """<!-- ═══════ TOP-LEFT: Brand Hero ═══════ -->
    <div class="corner-card" style="top: 36px; left: 40px; max-width: 320px;">
        <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 14px;">
            <div
                style="width: 36px; height: 36px; border-radius: 10px; background: linear-gradient(135deg, #1472FF, #00f0ff); display: flex; align-items: center; justify-content: center;">
                <span
                    style="color: white; font-weight: 700; font-size: 16px; font-family: 'Fredoka', sans-serif;">iC</span>
            </div>
            <div>
                <div
                    style="font-size: 11px; color: #1472FF; font-weight: 700; letter-spacing: 2px; text-transform: uppercase;">
                    Software House</div>
                <div style="font-size: 10px; color: #94a3b8; font-family: 'JetBrains Mono', monospace;">Bandung,
                    Indonesia</div>
            </div>
        </div>
        <div
            style="font-size: 26px; font-family: 'Fredoka', sans-serif; color: #0f172a; line-height: 1.25; margin-bottom: 14px;">
            Crafting Digital<br>Experiences.
        </div>
        <div class="tech-badges">
            <span class="tech-badge" style="background: rgba(20,114,255,0.1); color: #1472FF;">React</span>
            <span class="tech-badge" style="background: rgba(0,240,255,0.1); color: #0891b2;">Next.js</span>
            <span class="tech-badge" style="background: rgba(34,197,94,0.1); color: #16a34a;">Node.js</span>
            <span class="tech-badge" style="background: rgba(139,92,246,0.1); color: #7c3aed;">Flutter</span>
            <span class="tech-badge" style="background: rgba(249,115,22,0.1); color: #ea580c;">Laravel</span>
        </div>
    </div>

    <!-- ═══════ TOP-RIGHT: Live Status ═══════ -->
    <div class="corner-card" style="top: 36px; right: 40px; text-align: right;">
        <div style="display: flex; align-items: center; justify-content: flex-end; gap: 8px; margin-bottom: 12px;">
            <span class="pulse-dot"></span>
            <span
                style="font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #22c55e; font-weight: 500;">ALL
                SYSTEMS OPERATIONAL</span>
        </div>
        <div id="live-clock"
            style="font-family: 'JetBrains Mono', monospace; font-size: 28px; font-weight: 500; color: #0f172a; letter-spacing: 2px; line-height: 1;">
            00:00:00</div>
        <div
            style="font-family: 'JetBrains Mono', monospace; font-size: 10px; color: #94a3b8; margin-top: 4px; letter-spacing: 1px;">
            WIB (UTC+7)</div>
        <div class="stat-row" style="justify-content: flex-end;">
            <div class="stat-box">
                <div class="stat-value" style="color: #1472FF;">99.9<span style="font-size: 12px;">%</span></div>
                <div class="stat-label">Uptime</div>
            </div>
            <div class="stat-box">
                <div class="stat-value" style="color: #22c55e;">42<span style="font-size: 12px;">ms</span></div>
                <div class="stat-label">Latency</div>
            </div>
        </div>
    </div>

    <!-- ═══════ BOTTOM-LEFT: Terminal ═══════ -->
    <div class="corner-card" style="bottom: 36px; left: 40px;">
        <div class="terminal-box">
            <div class="terminal-header">
                <span></span><span></span><span></span>
                <div
                    style="margin-left: 10px; color: #94a3b8; font-size: 10px; font-family: 'JetBrains Mono', monospace;">
                    bash — icraft-core</div>
            </div>
            <div class="terminal-content" id="typing-text"></div>
        </div>
    </div>

    <!-- ═══════ BOTTOM-RIGHT: Brand + Stats ═══════ -->
    <div class="corner-card" style="bottom: 36px; right: 40px; text-align: right;">
        <div
            style="font-size: 28px; font-weight: 700; color: #0f172a; font-family: 'Fredoka', sans-serif; line-height: 1;">
            iCraft<span style="color: #1472FF;">.id</span></div>
        <div style="color: #64748b; font-size: 11px; font-weight: 500; margin-top: 4px; letter-spacing: 0.5px;">
            Development Collective — Est. 2020</div>

        <div class="stat-row" style="justify-content: flex-end; margin-top: 14px;">
            <div class="stat-box">
                <div class="stat-value" style="color: #1472FF;">50<span style="color: #64748b;">+</span></div>
                <div class="stat-label">Projects</div>
            </div>
            <div class="stat-box">
                <div class="stat-value" style="color: #1472FF;">20<span style="color: #64748b;">+</span></div>
                <div class="stat-label">Clients</div>
            </div>
        </div>
    </div>

    <!-- Woody Mascot -->
    <img src="woody_transparent.png" id="woody-mascot" alt="Woody" style="position: fixed; bottom: -400px; left: 15%; width: 250px; z-index: 9999; transition: transform 4s cubic-bezier(0.2, 0, 0.2, 1); pointer-events: none;">
    
    <!-- Release Button -->
    <div class="corner-card ui-bottom-left" style="bottom: 30px; left: 30px; position: fixed; z-index: 99;">
        <button id="btn-release-woody" style="background: rgba(255,255,255,0.8); backdrop-filter: blur(10px); border: 1px solid rgba(0,0,0,0.1); border-radius: 12px; padding: 10px 15px; font-family: 'Fredoka', sans-serif; cursor: pointer; color: #1472FF; font-weight: 600; display: flex; align-items: center; gap: 8px; box-shadow: 0 5px 15px rgba(0,0,0,0.05); transition: transform 0.2s;">
            <i class="fa-solid fa-rocket"></i> Lepaskan Woody!
        </button>
    </div>

    <div class="zoom-controls">
        <span id="zoom-icon">⊕</span>
        <span id="zoom-value">1.0×</span>
    </div>

    <!-- ═══════ BOTTOM-CENTER: Action Capsule ═══════ -->
    <div id="bottom-capsule">
        <a href="icmarket.html" class="capsule-btn btn-market">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
            IC Market
        </a>
        <a href="buyuscoffee.html" class="capsule-btn btn-coffee">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"></path><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path><line x1="6" y1="1" x2="6" y2="4"></line><line x1="10" y1="1" x2="10" y2="4"></line><line x1="14" y1="1" x2="14" y2="4"></line></svg>
            Buy Us a Coffee
        </a>
    </div>

    """

html_start_idx = content.find(html_start)
html_end_idx = content.find(html_end)
content = content[:html_start_idx] + original_html + content[html_end_idx:]

with open('/Users/icad/pricelist/index.html', 'w') as f:
    f.write(content)
