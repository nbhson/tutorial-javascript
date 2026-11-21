// ❌ Bẫy so sánh theo reference
new Set([{ id: 1 }]).has({ id: 1 }); // false!

// ✅ Kiểm tra theo giá trị: dùng key primitive
new Set(["1"]).has("1"); // true
// hoặc map sang key primitive trước
const byId = new Set(users.map((u) => u.id));
byId.has(1); // true
