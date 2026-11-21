# Node.js mặc định hiểu .js là CommonJS
node app.js   # ❌ SyntaxError: Cannot use import statement outside a module
# Fix 1: package.json có "type": "module"
# Fix 2: đổi thành app.mjs
