import re

with open('/Users/icad/pricelist/index.html', 'r') as f:
    content = f.read()

# 1. Replace CSS
css_start = "/* Enhanced Corner UI */"
css_end = "/* Bottom Sheet Modal */"

new_css = """/* ═══════ GAME HUD UI ═══════ */
        .hud-panel {
            position: absolute;
            z-index: 10;
            background: rgba(255, 255, 255, 0.85);
            backdrop-filter: blur(15px);
            border: 4px solid #fff;
            border-radius: 28px;
            padding: 24px;
            box-shadow: 
                0 15px 35px rgba(0,0,0,0.08),
                inset 0 -5px 15px rgba(20, 114, 255, 0.05),
                0 0 0 2px rgba(20, 114, 255, 0.15);
            font-family: 'Fredoka', sans-serif;
            color: #111;
            transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .hud-panel:hover {
            transform: scale(1.02) translateY(-4px);
            box-shadow: 
                0 20px 40px rgba(20, 114, 255, 0.15),
                inset 0 -5px 15px rgba(20, 114, 255, 0.08),
                0 0 0 2px #1472FF;
        }

        /* Profile */
        .hud-profile { display: flex; align-items: center; gap: 16px; margin-bottom: 20px; }
        .hud-avatar {
            width: 60px; height: 60px; border-radius: 20px;
            background: linear-gradient(135deg, #1472FF, #00f0ff);
            color: #fff; display: flex; align-items: center; justify-content: center;
            font-size: 26px; font-weight: 700;
            box-shadow: 0 8px 20px rgba(20, 114, 255, 0.3), inset 0 3px 6px rgba(255,255,255,0.4);
            border: 3px solid #fff;
        }
        .hud-name { font-size: 20px; font-weight: 600; color: #111; line-height: 1.2; }
        .hud-level { font-size: 13px; color: #1472FF; font-weight: 700; margin-top: 6px; background: rgba(20,114,255,0.1); padding: 5px 12px; border-radius: 12px; display: inline-block; }
        .hud-level span { color: #555; margin-left: 6px; font-weight: 500; }

        /* XP Bar */
        .hud-xp-container { margin-bottom: 20px; background: rgba(0,0,0,0.02); padding: 15px; border-radius: 20px; border: 2px solid rgba(255,255,255,0.8); box-shadow: inset 0 2px 5px rgba(0,0,0,0.02); }
        .hud-xp-label { display: flex; justify-content: space-between; font-size: 13px; font-weight: 600; color: #444; margin-bottom: 10px; }
        .hud-xp-label span:last-child { color: #00f0ff; font-weight: 700; }
        .hud-xp-bar { height: 14px; background: rgba(0,0,0,0.08); border-radius: 7px; overflow: hidden; box-shadow: inset 0 2px 4px rgba(0,0,0,0.1); padding: 2px; }
        .hud-xp-fill { width: 100%; height: 100%; background: linear-gradient(90deg, #1472FF, #00f0ff); border-radius: 5px; box-shadow: 0 0 10px rgba(0,240,255,0.5); position: relative; }
        .hud-xp-fill::after { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 40%; background: rgba(255,255,255,0.3); border-radius: 5px 5px 0 0; }
        
        /* Buffs */
        .hud-buffs { display: flex; gap: 12px; }
        .hud-buff { 
            width: 42px; height: 42px; border-radius: 14px; display: flex; align-items: center; justify-content: center; font-size: 20px;
            background: #fff; box-shadow: 0 5px 12px rgba(0,0,0,0.05); border: 2px solid rgba(0,0,0,0.04); color: #1472FF;
            transition: all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .hud-buff:hover { transform: translateY(-4px) scale(1.1); box-shadow: 0 10px 20px rgba(20, 114, 255, 0.2); border-color: #1472FF; }

        /* Radar */
        .hud-radar-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
        .hud-radar-title { font-size: 14px; font-weight: 700; color: #555; display: flex; align-items: center; gap: 8px; }
        .hud-radar-pulse { width: 14px; height: 14px; background: #22c55e; border-radius: 50%; box-shadow: 0 0 0 0 rgba(34,197,94,0.5); animation: pulse-glow 1.5s infinite; border: 2px solid #fff; }
        .hud-clock { font-size: 46px; font-weight: 700; color: #111; letter-spacing: 2px; line-height: 1; margin-bottom: 20px; text-shadow: 3px 3px 0px rgba(20,114,255,0.1); }
        .hud-mission-stats { display: flex; gap: 15px; background: rgba(0,0,0,0.02); padding: 15px; border-radius: 20px; border: 2px solid rgba(255,255,255,0.8); }
        .hud-m-stat { flex: 1; display: flex; flex-direction: column; }
        .hud-m-stat .m-label { font-size: 11px; color: #888; font-weight: 700; margin-bottom: 4px; }
        .hud-m-stat .m-val { font-size: 18px; font-weight: 700; }

        /* Stats */
        .hud-achievement-title { font-size: 36px; font-weight: 700; line-height: 1; margin-bottom: 8px; }
        .hud-achievement-desc { font-size: 14px; color: #666; font-weight: 500; margin-bottom: 24px; }
        .hud-stats-grid { display: flex; gap: 15px; justify-content: flex-end; }
        .hud-stat-box { background: linear-gradient(135deg, #fff, #f9f9f9); padding: 18px; border-radius: 20px; border: 2px solid rgba(0,0,0,0.05); min-width: 85px; text-align: center; box-shadow: 0 8px 20px rgba(0,0,0,0.04); }
        .hud-stat-box .h-val { font-size: 28px; font-weight: 700; color: #1472FF; line-height: 1; }
        .hud-stat-box .h-label { font-size: 12px; font-weight: 600; color: #888; margin-top: 6px; }

        /* Comms & Skill */
        .hud-comms-wrapper { position: absolute; z-index: 10; display: flex; flex-direction: column; gap: 20px; align-items: flex-start; }
        .hud-chat-log { background: rgba(17,17,17,0.8); backdrop-filter: blur(15px); border-radius: 24px; padding: 20px; border: 3px solid rgba(255,255,255,0.15); width: 320px; box-shadow: 0 15px 40px rgba(0,0,0,0.25); }
        .hud-chat-header { color: #00f0ff; font-size: 11px; font-weight: 700; margin-bottom: 12px; font-family: 'JetBrains Mono', monospace; display: flex; align-items: center; gap: 8px; letter-spacing: 1px; }
        .hud-chat-text { color: #fff; font-family: 'JetBrains Mono', monospace; font-size: 13px; line-height: 1.5; min-height: 40px; }
        
        .hud-skill-btn { 
            background: linear-gradient(135deg, #1472FF, #00f0ff); border: 4px solid #fff; border-radius: 24px; 
            padding: 16px 30px; color: #fff; font-family: 'Fredoka', sans-serif; font-weight: 700; font-size: 18px; 
            cursor: pointer; display: flex; align-items: center; gap: 12px; box-shadow: 0 12px 30px rgba(20,114,255,0.4), inset 0 -6px 0 rgba(0,0,0,0.15); 
            transition: all 0.15s; text-shadow: 1px 1px 0 rgba(0,0,0,0.2); outline: none;
        }
        .hud-skill-btn:active { transform: translateY(6px); box-shadow: 0 5px 15px rgba(20,114,255,0.4), inset 0 0 0 rgba(0,0,0,0.15); }
        .hud-skill-btn i { font-size: 22px; }

        /* Hotbar */
        .hud-hotbar {
            position: fixed; bottom: 35px; left: 50%; transform: translateX(-50%); z-index: 100;
            display: flex; gap: 15px; background: rgba(255,255,255,0.9); backdrop-filter: blur(20px);
            padding: 15px; border-radius: 30px; border: 4px solid #fff;
            box-shadow: 0 25px 50px rgba(0,0,0,0.1), inset 0 -5px 15px rgba(0,0,0,0.03);
            transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1) !important;
        }
        .hud-hotbar-slot {
            width: 70px; height: 70px; background: #f4f4f6; border: 3px solid rgba(0,0,0,0.04); border-radius: 20px;
            display: flex; align-items: center; justify-content: center; position: relative; text-decoration: none;
            color: #555; font-size: 28px; transition: all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1); box-shadow: inset 0 4px 8px rgba(0,0,0,0.02);
        }
        .hud-hotbar-slot:hover {
            background: #fff; border-color: #1472FF; color: #1472FF; transform: translateY(-8px);
            box-shadow: 0 15px 25px rgba(20,114,255,0.2), inset 0 -4px 0 rgba(20,114,255,0.1);
        }
        .slot-key {
            position: absolute; top: -10px; left: -10px; background: #111; color: #fff; font-size: 11px; font-weight: 700;
            width: 24px; height: 24px; border-radius: 8px; display: flex; align-items: center; justify-content: center;
            border: 2px solid #fff; box-shadow: 0 4px 8px rgba(0,0,0,0.2); font-family: 'JetBrains Mono', monospace;
        }
        .slot-tooltip {
            position: absolute; top: -50px; left: 50%; transform: translateX(-50%) scale(0.8); opacity: 0;
            background: #111; color: #fff; padding: 8px 14px; border-radius: 10px; font-size: 13px; font-weight: 600;
            pointer-events: none; transition: all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1); white-space: nowrap; font-family: 'Fredoka', sans-serif;
        }
        .slot-tooltip::after {
            content: ''; position: absolute; bottom: -4px; left: 50%; transform: translateX(-50%) rotate(45deg);
            width: 10px; height: 10px; background: #111;
        }
        .hud-hotbar-slot:hover .slot-tooltip { opacity: 1; transform: translateX(-50%) scale(1); }
        
        @keyframes pulse-glow {
            0%, 100% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.5); }
            50% { box-shadow: 0 0 0 8px rgba(34, 197, 94, 0); }
        }

        /* """

# Find where to slice CSS
css_start_idx = content.find(css_start)
css_end_idx = content.find(css_end)
content = content[:css_start_idx] + new_css + content[css_end_idx:]

# 2. Replace HTML elements
html_start = "<!-- ═══════ TOP-LEFT: Brand Hero ═══════ -->"
html_end = "<!-- Bottom Sheet Overlay -->"

new_html = """<!-- ═══════ TOP-LEFT: Player Profile HUD ═══════ -->
    <div class="hud-panel ui-top-left" style="top: 35px; left: 35px; width: 360px;">
        <div class="hud-profile">
            <div class="hud-avatar">iC</div>
            <div class="hud-info">
                <div class="hud-name">iCraft Software House</div>
                <div class="hud-level">LVL 99 <span>Master Crafter</span></div>
            </div>
        </div>
        <div class="hud-xp-container">
            <div class="hud-xp-label">
                <span>Crafting Digital Experiences.</span>
                <span>MAX</span>
            </div>
            <div class="hud-xp-bar"><div class="hud-xp-fill"></div></div>
        </div>
        <div class="hud-buffs">
            <div class="hud-buff buff-react"><i class="fa-brands fa-react"></i></div>
            <div class="hud-buff buff-node"><i class="fa-brands fa-node-js"></i></div>
            <div class="hud-buff buff-laravel"><i class="fa-brands fa-laravel"></i></div>
            <div class="hud-buff buff-flutter"><i class="fa-brands fa-android"></i></div>
        </div>
    </div>

    <!-- ═══════ TOP-RIGHT: Mission Radar HUD ═══════ -->
    <div class="hud-panel ui-top-right" style="top: 35px; right: 35px; width: 300px;">
        <div class="hud-radar-header">
            <div class="hud-radar-title"><i class="fa-solid fa-satellite-dish"></i> MISSION STATUS</div>
            <div class="hud-radar-pulse"></div>
        </div>
        <div class="hud-clock" id="live-clock">00:00:00</div>
        <div class="hud-mission-stats">
            <div class="hud-m-stat">
                <span class="m-label">SERVER UPTIME</span>
                <span class="m-val" style="color: #00f0ff;">99.9%</span>
            </div>
            <div class="hud-m-stat">
                <span class="m-label">NET PING</span>
                <span class="m-val" style="color: #22c55e;">42ms</span>
            </div>
        </div>
    </div>

    <!-- ═══════ BOTTOM-LEFT: Comms & Skill HUD ═══════ -->
    <div class="hud-comms-wrapper ui-bottom-left" style="bottom: 35px; left: 35px;">
        <div class="hud-chat-log">
            <div class="hud-chat-header"><i class="fa-solid fa-terminal"></i> COMMS LINK ACTIVE</div>
            <div class="hud-chat-text" id="typing-text"></div>
        </div>
        
        <button id="btn-release-woody" class="hud-skill-btn">
            <i class="fa-solid fa-rocket"></i>
            <span>LEPASKAN WOODY!</span>
        </button>
    </div>

    <!-- ═══════ BOTTOM-RIGHT: Achievement HUD ═══════ -->
    <div class="hud-panel ui-bottom-right" style="bottom: 35px; right: 35px; text-align: right;">
        <div class="hud-achievement-title">iCraft<span style="color: #1472FF;">.id</span></div>
        <div class="hud-achievement-desc">Dev Collective — Est. 2020</div>
        <div class="hud-stats-grid">
            <div class="hud-stat-box">
                <div class="h-val">50+</div>
                <div class="h-label">Projects</div>
            </div>
            <div class="hud-stat-box">
                <div class="h-val">20+</div>
                <div class="h-label">Clients</div>
            </div>
        </div>
    </div>

    <!-- Woody Mascot -->
    <img src="woody_transparent.png" id="woody-mascot" alt="Woody" style="position: fixed; bottom: -400px; left: 15%; width: 250px; z-index: 9999; transition: transform 4s cubic-bezier(0.2, 0, 0.2, 1); pointer-events: none;">

    <!-- ═══════ BOTTOM-CENTER: Action Hotbar HUD ═══════ -->
    <div id="bottom-capsule" class="hud-hotbar">
        <a href="icmarket.html" class="hud-hotbar-slot">
            <div class="slot-key">1</div>
            <i class="fa-solid fa-store slot-icon"></i>
            <div class="slot-tooltip">IC Market</div>
        </a>
        <a href="buyuscoffee.html" class="hud-hotbar-slot btn-coffee">
            <div class="slot-key">2</div>
            <i class="fa-solid fa-mug-hot slot-icon"></i>
            <div class="slot-tooltip">Buy Us Coffee</div>
        </a>
    </div>

    """

html_start_idx = content.find(html_start)
html_end_idx = content.find(html_end)
content = content[:html_start_idx] + new_html + content[html_end_idx:]

with open('/Users/icad/pricelist/index.html', 'w') as f:
    f.write(content)

