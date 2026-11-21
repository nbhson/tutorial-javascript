// ES2026: Math.sumPrecise — cong chinh xac nhat co hoc
Math.sumPrecise([0.1, 0.2]);
// 0.3 ✅

Math.sumPrecise([0.1, 0.2, 0.3]);
// 0.6 ✅

// Hoạt động với mọi số float, trả về đúng số học IEEE 754 "tốt nhất có thể"
Math.sumPrecise([1e308, 1, -1e308]);
// 0 — giải thuật Neumaier/Shewchuk tránh mất số nhỏ khi cộng với số lớn
