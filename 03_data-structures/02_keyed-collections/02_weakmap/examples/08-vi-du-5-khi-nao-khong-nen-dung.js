// ❌ Cần duyệt tất cả entries? WeakMap không làm được.
// Ví dụ: "tìm node có clickCount cao nhất" — với WeakMap bạn không liệt kê được key.
// → Cần Map + hàm cleanup thủ công, hoặc cấu trúc dữ liệu khác.

// ❌ Cần biết có bao nhiêu entry (.size)? Không có.

// ❌ Key là primitive (string id)? TypeError.
// → Dùng Map.
