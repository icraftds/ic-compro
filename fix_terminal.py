import re

with open('/Users/icad/pricelist/index.html', 'r') as f:
    content = f.read()

# Remove HTML block
html_to_remove = """    <!-- ═══════ BOTTOM-LEFT: Terminal ═══════ -->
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
    </div>"""

# Remove JS block
js_to_remove = """        // Terminal Typing Effect
        const lines = [
            "> icraft run dev",
            "> Loading dependencies...",
            "> Compiling robust architectures...",
            "> Status: All systems ready.",
            "> waiting for clients 😇"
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
        setTimeout(typeText, 1000);"""


if html_to_remove in content:
    content = content.replace(html_to_remove, "")
else:
    print("HTML not found exactly as string. Falling back to regex.")
    content = re.sub(r'<!-- ═══════ BOTTOM-LEFT: Terminal ═══════ -->.*?</div>\s*</div>\s*</div>', '', content, flags=re.DOTALL)


if js_to_remove in content:
    content = content.replace(js_to_remove, "")
else:
    print("JS not found exactly as string. Falling back to regex.")
    content = re.sub(r'// Terminal Typing Effect.*?setTimeout\(typeText, 1000\);', '', content, flags=re.DOTALL)


with open('/Users/icad/pricelist/index.html', 'w') as f:
    f.write(content)

