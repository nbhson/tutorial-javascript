Math.max.call(null, [1, 2, 3]);    // NaN — array là 1 đối số duy nhất
Math.max.apply(null, [1, 2, 3]);   // 3 — ✅ spread array thành đối số
