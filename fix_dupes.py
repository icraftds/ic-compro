import re

with open('/Users/icad/pricelist/index.html', 'r') as f:
    content = f.read()

# We need to remove the FIRST instance of Woody Mascot, Release Button, and bottom-capsule
# that occur BEFORE the <!-- ═══════ TOP-LEFT: Brand Hero ═══════ -->

start_marker = "    <!-- Woody Mascot -->"
end_marker = "    <!-- ═══════ TOP-LEFT: Brand Hero ═══════ -->"

start_idx = content.find(start_marker)
end_idx = content.find(end_marker)

# Make sure this is the first instance (which we want to delete)
if start_idx != -1 and end_idx != -1 and start_idx < end_idx:
    content = content[:start_idx] + content[end_idx:]
    with open('/Users/icad/pricelist/index.html', 'w') as f:
        f.write(content)
    print("Deleted duplicate elements successfully.")
else:
    print("Did not find duplicates in the expected order.")
