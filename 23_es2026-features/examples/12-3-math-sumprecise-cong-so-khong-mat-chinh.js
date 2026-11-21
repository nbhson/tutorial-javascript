// Tính tổng tiền (float money) — sai số 1e-15 cũng có thể thành bug
const total = Math.sumPrecise(cart.map(i => i.price));

// Thống kê: trung bình cộng chính xác
const avg = Math.sumPrecise(measurements) / measurements.length;
