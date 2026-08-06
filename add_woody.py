import re

with open('/Users/icad/pricelist/index.html', 'r') as f:
    content = f.read()

html_to_add = """
    <!-- Woody Mascot -->
    <img src="woody_transparent.png" id="woody-mascot" alt="Woody" style="position: fixed; bottom: -400px; left: 15%; width: 250px; z-index: 9999; transition: transform 4s cubic-bezier(0.2, 0, 0.2, 1); pointer-events: none;">
    
    <!-- Release Button -->
    <div class="corner-card ui-bottom-left" style="bottom: 30px; left: 30px; position: fixed; z-index: 99;">
        <button id="btn-release-woody" style="background: rgba(255,255,255,0.8); backdrop-filter: blur(10px); border: 1px solid rgba(0,0,0,0.1); border-radius: 12px; padding: 10px 15px; font-family: 'Fredoka', sans-serif; cursor: pointer; color: #1472FF; font-weight: 600; display: flex; align-items: center; gap: 8px; box-shadow: 0 5px 15px rgba(0,0,0,0.05); transition: transform 0.2s;">
            <i class="fa-solid fa-rocket"></i> Lepaskan Woody!
        </button>
    </div>
"""
content = content.replace('    <div id="bottom-capsule">', html_to_add + '\n    <div id="bottom-capsule">')

js_to_add = """
        const btnWoody = document.getElementById('btn-release-woody');
        const woodyMascot = document.getElementById('woody-mascot');
        
        btnWoody.addEventListener('click', () => {
            btnWoody.style.transform = 'scale(0.9)';
            setTimeout(() => btnWoody.style.transform = 'scale(1)', 200);
            
            // Reset position if it was already flying
            woodyMascot.style.transition = 'none';
            woodyMascot.style.transform = 'translateY(0) rotate(0deg)';
            
            // Trigger reflow
            void woodyMascot.offsetWidth;
            
            // Fly up!
            woodyMascot.style.transition = 'transform 3.5s cubic-bezier(0.5, 0, 0.2, 1)';
            woodyMascot.style.transform = 'translateY(-150vh) rotate(15deg)';
        });
"""
content = content.replace("        const worldEl = document.getElementById('world');", js_to_add + "\n        const worldEl = document.getElementById('world');")

with open('/Users/icad/pricelist/index.html', 'w') as f:
    f.write(content)
