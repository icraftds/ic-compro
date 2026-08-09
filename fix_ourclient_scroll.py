import re

with open('/Users/icad/pricelist/index.html', 'r') as f:
    content = f.read()

# 1. Update openOurClients and closeOurClients
old_js = '''    <script>
        function openOurClients(e) {
            if (e) e.preventDefault();
            document.getElementById('ourClientSheetOverlay').classList.add('active');
            document.getElementById('ourClientSheet').classList.add('active');
        }
        function closeOurClients() {
            document.getElementById('ourClientSheetOverlay').classList.remove('active');
            document.getElementById('ourClientSheet').classList.remove('active');
        }
    </script>'''

new_js = '''    <script>
        function openOurClients(e) {
            if (e) e.preventDefault();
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
            document.getElementById('ourClientSheetOverlay').classList.remove('active');
            document.getElementById('ourClientSheet').classList.remove('active');
            
            const capsule = document.getElementById('bottom-capsule');
            capsule.style.transform = `translateX(-50%) translateY(0)`;
        }
    </script>'''

content = content.replace(old_js, new_js)

# 2. Fix the wheel event intercepting bottom sheet scrolls
old_wheel = '''        window.addEventListener('wheel', (e) => {
            e.preventDefault();
            const delta = e.deltaMode === 1 ? e.deltaY * 20 : e.deltaY;'''

new_wheel = '''        window.addEventListener('wheel', (e) => {
            if (document.getElementById('bs-overlay').classList.contains('active') || 
                (document.getElementById('ourClientSheetOverlay') && document.getElementById('ourClientSheetOverlay').classList.contains('active'))) {
                return; // Let normal scrolling happen inside bottom sheets
            }
            e.preventDefault();
            const delta = e.deltaMode === 1 ? e.deltaY * 20 : e.deltaY;'''

content = content.replace(old_wheel, new_wheel)

with open('/Users/icad/pricelist/index.html', 'w') as f:
    f.write(content)

print("Fixed scroll and bottom capsule elevation for Our Clients.")
