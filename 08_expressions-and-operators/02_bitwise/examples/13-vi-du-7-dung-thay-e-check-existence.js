const arr = [10, 20, 30];

// ❌ Cách cũ — dùng ~indexOf
if (~arr.indexOf(20)) {
  console.log("Tìm thấy 20");
}

// ✅ Cách mới — dùng includes (rõ ràng hơn nhiều)
if (arr.includes(20)) {
  console.log("Tìm thấy 20");
}

// ❌ Cách cũ — dùng ~lastIndexOf
if (~arr.lastIndexOf(99)) { ... }

// ✅ Cách mới
if (!arr.includes(99)) { ... }
