const m = new Map();

// set(key, value) — thêm hoặc cập nhật
m.set("name", "Sơn");
m.set(42, "the answer");
m.set(true, "boolean");
m.set({ id: 1 }, "object key");
m.set(Symbol("id"), "symbol key");

// get(key) — truy xuất
console.log(m.get("name"));           // "Sơn"
console.log(m.get(42));               // "the answer"
console.log(m.get({ id: 1 }));        // undefined! — different object reference
console.log(m.get(Symbol("id")));     // undefined! — different symbol instance

// has(key) — kiểm tra tồn tại
console.log(m.has("name"));           // true

// delete(key) — xóa
m.delete(42);
console.log(m.has(42));               // false

// size — số lượng entries
console.log(m.size);                  // 4

// clear() — xóa tất cả
m.clear();
console.log(m.size);                  // 0
