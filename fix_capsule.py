import re

with open('/Users/icad/pricelist/index.html', 'r') as f:
    content = f.read()

# 1. Remove the standalone Release Button container
btn_html = """    <!-- Release Button -->
    <div class="corner-card ui-bottom-left" style="bottom: 30px; left: 30px; position: fixed; z-index: 99;">
        <style>
            .btn-woody-3d {
                background: linear-gradient(90deg, #188bf6 0%, #00d2ff 100%);
                border: 4px solid #ffffff;
                border-radius: 999px;
                padding: 12px 28px;
                font-family: 'Fredoka', sans-serif;
                cursor: pointer;
                color: #ffffff;
                font-weight: 800;
                font-size: 20px;
                letter-spacing: 0.5px;
                display: flex;
                align-items: center;
                gap: 12px;
                box-shadow: 0 8px 0 #0093e9, 0 15px 25px rgba(24,139,246,0.3);
                transition: all 0.15s cubic-bezier(0.4, 0, 0.2, 1);
                text-transform: uppercase;
                text-shadow: 1px 1px 0 rgba(0,0,0,0.1);
            }
            .btn-woody-3d:active {
                transform: translateY(8px);
                box-shadow: 0 0px 0 #0093e9, 0 5px 10px rgba(24,139,246,0.3);
            }
            .btn-woody-3d i {
                font-size: 26px;
                transform: rotate(-15deg);
            }
        </style>
        <button id="btn-release-woody" class="btn-woody-3d">
            <i class="fa-solid fa-rocket"></i> LEPASKAN WOODY!
        </button>
    </div>"""
    
content = content.replace(btn_html, "")

# 2. Add the generalized 3D pill class to the global CSS or just before bottom-capsule
new_capsule_html = """    <style>
        .btn-3d-pill {
            background: linear-gradient(90deg, #188bf6 0%, #00d2ff 100%);
            border: 4px solid #ffffff;
            border-radius: 999px;
            padding: 12px 24px;
            font-family: 'Fredoka', sans-serif;
            cursor: pointer;
            color: #ffffff !important;
            font-weight: 800;
            font-size: 15px;
            letter-spacing: 0.5px;
            display: flex;
            align-items: center;
            gap: 10px;
            box-shadow: 0 6px 0 #0093e9, 0 10px 20px rgba(24,139,246,0.25);
            transition: all 0.15s cubic-bezier(0.4, 0, 0.2, 1);
            text-transform: uppercase;
            text-shadow: 1px 1px 0 rgba(0,0,0,0.1);
            text-decoration: none;
            white-space: nowrap;
        }
        .btn-3d-pill:active {
            transform: translateY(6px);
            box-shadow: 0 0px 0 #0093e9, 0 4px 8px rgba(24,139,246,0.25);
        }
        .btn-3d-pill i, .btn-3d-pill svg {
            font-size: 20px;
            width: 20px;
            height: 20px;
        }
        
        .btn-3d-pill.btn-market {
            background: linear-gradient(90deg, #8B5CF6 0%, #C084FC 100%);
            box-shadow: 0 6px 0 #6D28D9, 0 10px 20px rgba(139,92,246,0.25);
        }
        .btn-3d-pill.btn-market:active {
            box-shadow: 0 0px 0 #6D28D9, 0 4px 8px rgba(139,92,246,0.25);
        }
        
        .btn-3d-pill.btn-coffee {
            background: linear-gradient(90deg, #F97316 0%, #FBBF24 100%);
            box-shadow: 0 6px 0 #C2410C, 0 10px 20px rgba(249,115,22,0.25);
        }
        .btn-3d-pill.btn-coffee:active {
            box-shadow: 0 0px 0 #C2410C, 0 4px 8px rgba(249,115,22,0.25);
        }
    </style>
    <!-- ═══════ BOTTOM-CENTER: Action Capsule ═══════ -->
    <div id="bottom-capsule">
        <a href="icmarket.html" class="btn-3d-pill btn-market">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
            IC MARKET
        </a>
        <button id="btn-release-woody" class="btn-3d-pill">
            <i class="fa-solid fa-rocket" style="transform: rotate(-15deg);"></i> LEPASKAN WOODY!
        </button>
        <a href="buyuscoffee.html" class="btn-3d-pill btn-coffee">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"></path><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path><line x1="6" y1="1" x2="6" y2="4"></line><line x1="10" y1="1" x2="10" y2="4"></line><line x1="14" y1="1" x2="14" y2="4"></line></svg>
            BUY US COFFEE
        </a>
    </div>"""

old_capsule = """    <!-- ═══════ BOTTOM-CENTER: Action Capsule ═══════ -->
    <div id="bottom-capsule">
        <a href="icmarket.html" class="capsule-btn btn-market">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
            IC Market
        </a>
        <a href="buyuscoffee.html" class="capsule-btn btn-coffee">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"></path><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path><line x1="6" y1="1" x2="6" y2="4"></line><line x1="10" y1="1" x2="10" y2="4"></line><line x1="14" y1="1" x2="14" y2="4"></line></svg>
            Buy Us a Coffee
        </a>
    </div>"""

content = content.replace(old_capsule, new_capsule_html)

with open('/Users/icad/pricelist/index.html', 'w') as f:
    f.write(content)

print("Merged buttons into bottom capsule successfully.")
