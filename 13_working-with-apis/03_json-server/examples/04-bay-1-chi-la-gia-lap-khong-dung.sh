# JSON Server lưu data vào file, không có database thật
# Không có authentication, rate limiting, validation phức tạp
json-server --watch server.json
# ✅ Good cho: prototype, demo, learning
# ❌ Bad cho: production, real auth, complex business logic
