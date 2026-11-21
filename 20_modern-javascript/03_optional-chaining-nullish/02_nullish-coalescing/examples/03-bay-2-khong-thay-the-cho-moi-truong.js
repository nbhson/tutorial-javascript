// Nếu muốn bỏ TẤT CẢ falsy ((bao gồm 0, ""), false) --> dùng ||
const input = "" || "default"; // "default" <-- có thể đúng hoặc sai tùy ngữ cảnh
const input = "" ?? "default"; // "" <-- giữ empty string hợp lệ
