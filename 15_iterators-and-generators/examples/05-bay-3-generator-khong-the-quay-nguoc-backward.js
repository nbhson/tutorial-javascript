function* gen() { yield 1; yield 2; yield 3; }
const g = gen();
g.next(); g.next();
// Không có cách nào để "quay lại" yield 1 — chỉ tiếp diễn về phía trước
