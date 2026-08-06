import re

with open('/Users/icad/pricelist/index.html', 'r') as f:
    content = f.read()

# 1. Fix .bs-icon (flex-shrink: 0)
content = content.replace(
    'width: 50px; height: 50px; border-radius: 15px; background: rgba(20,114,255,0.1);',
    'width: 50px; height: 50px; border-radius: 15px; background: rgba(20,114,255,0.1); flex-shrink: 0;'
)

# 2. Modernize .bs-form inputs
old_input_css = """        .bs-form .form-control {
            width: 100%; background: #f9f9f9; border: 1px solid rgba(0,0,0,0.1); border-radius: 12px;
            padding: 14px 14px 14px 45px; margin-bottom: 20px; font-family: 'Inter', sans-serif; transition: all 0.3s; box-sizing: border-box;
        }
        .bs-form .form-control:focus { outline: none; border-color: #1472FF; box-shadow: 0 0 0 4px rgba(20,114,255,0.1); background: #fff; }
        .bs-input-wrapper { position: relative; }
        .bs-input-icon { position: absolute; left: 16px; top: 16px; color: #999; }
        .bs-btn-submit {
            width: 100%; padding: 14px; background: #111; color: #fff; border: none; border-radius: 12px;
            font-family: 'Fredoka', sans-serif; font-size: 1.1rem; cursor: pointer; transition: all 0.3s;
        }
        .bs-btn-submit:hover { background: #1472FF; transform: translateY(-3px); box-shadow: 0 10px 20px rgba(0,0,0,0.1); }"""

new_input_css = """        .bs-form .form-control {
            width: 100%; 
            background: rgba(255, 255, 255, 0.6); 
            border: 1px solid rgba(0, 0, 0, 0.06); 
            border-radius: 16px;
            padding: 16px 16px 16px 48px; 
            margin-bottom: 20px; 
            font-family: 'Inter', sans-serif; 
            font-size: 1rem;
            color: #111;
            transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1); 
            box-sizing: border-box;
            box-shadow: inset 0 2px 4px rgba(0,0,0,0.02), 0 2px 10px rgba(0,0,0,0.02);
            backdrop-filter: blur(10px);
        }
        .bs-form .form-control::placeholder { color: #888; font-weight: 400; }
        .bs-form .form-control:focus { 
            outline: none; 
            border-color: #1472FF; 
            box-shadow: inset 0 2px 4px rgba(0,0,0,0.01), 0 8px 20px rgba(20,114,255,0.15); 
            background: #ffffff; 
            transform: translateY(-2px);
        }
        .bs-input-wrapper { position: relative; }
        .bs-input-icon { 
            position: absolute; left: 18px; top: 18px; 
            color: #a1a1aa; font-size: 1.1rem; transition: color 0.4s ease; 
        }
        .bs-form .form-control:focus ~ .bs-input-icon, 
        .bs-form .form-control:focus + .bs-input-icon {
            color: #1472FF;
        }
        .bs-btn-submit {
            width: 100%; padding: 16px; background: linear-gradient(135deg, #111, #333); color: #fff; border: none; border-radius: 16px;
            font-family: 'Inter', sans-serif; font-size: 1.05rem; font-weight: 600; cursor: pointer; transition: all 0.3s;
            box-shadow: 0 4px 15px rgba(0,0,0,0.1);
        }
        .bs-btn-submit:hover { 
            background: linear-gradient(135deg, #1472FF, #00f0ff); 
            transform: translateY(-3px); 
            box-shadow: 0 10px 25px rgba(20,114,255,0.3); 
        }"""
content = content.replace(old_input_css, new_input_css)

# 3. Change Alamat Kantor Icon
content = content.replace('<i class="fa-solid fa-location-dot"></i>', '<i class="fa-solid fa-building"></i>')

# 4. Change input icons to be more fitting
content = content.replace('<i class="fa-solid fa-at bs-input-icon"></i>', '<i class="fa-regular fa-envelope bs-input-icon"></i>')
content = content.replace('<i class="fa-solid fa-user bs-input-icon"></i>', '<i class="fa-regular fa-user bs-input-icon"></i>')
content = content.replace('<i class="fa-solid fa-comment bs-input-icon"></i>', '<i class="fa-regular fa-message bs-input-icon"></i>')

with open('/Users/icad/pricelist/index.html', 'w') as f:
    f.write(content)
