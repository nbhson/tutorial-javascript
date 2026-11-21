// Ternary truyền thống
const defaultName = name !== null && name !== undefined ? name : "Ẩn danh";

// Nullish coalescing (ngắn gọn hơn)
const defaultName2 = name ?? "Ẩn danh";

// Nullish chỉ xét null/undefined, không xét falsy khác (0, "", false)
const value = 0 ?? 100; // 0 — khác với 0 || 100 = 100
console.log(value); // 0
