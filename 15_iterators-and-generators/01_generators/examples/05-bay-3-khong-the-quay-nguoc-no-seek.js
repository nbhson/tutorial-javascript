function* gen() { yield 1; yield 2; yield 3; }
const g = gen();
g.next(); g.next();
// Không có cách nào để lấy lại giá trị 1 — chỉ có thể tiến tới
