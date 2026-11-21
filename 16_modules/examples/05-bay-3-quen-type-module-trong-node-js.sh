# Không có "type": "module" trong package.json
node app.js  # ❌ SyntaxError: Cannot use import statement outside a module
# Fix: thêm "type": "module" vào package.json, hoặc đổi đuôi .mjs
