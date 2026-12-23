const p = Promise.reject("Oops");
// Không có .catch() → unhandled rejection (lỗi ngầm)
