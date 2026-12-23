// ❌ Nguy hiểm — chạy arbitrary code, slow, security risk
eval("return 2 + 2");

// ✅ Thay thế
new Function("return 2 + 2")(); // tương đương nhưng vẫn không nên dùng
