const result = Math.max.apply(null, [1, 2, 3]); // 3 — apply gọi ngay
// Nếu muốn hàm mới: Math.max.bind(null, ...) — nhưng bind không nhận array
