// Nhận iterable, KHÔNG phải rest args
Math.sumPrecise(1, 2);        // NaN? — KHÔNG dùng kiểu này
Math.sumPrecise([1, 2]);      // 3 ✅

// Mảng rỗng trả về -0 (theo spec), không phải 0
Math.sumPrecise([]); // -0

// Chỉ dùng cho Number — BigInt cộng bằng reduce như cũ
