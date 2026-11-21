console.log(+"42");   // 42  — ép string thành số
console.log(+true);   // 1   — true → 1
console.log(+false);  // 0   — false → 0
console.log(+null);   // 0   — null → 0
console.log(+"");     // 0   — "" → 0
console.log(+"abc");  // NaN — không ép được

// So sánh với Number()
console.log(Number("42")); // 42 — tương đương +
console.log(Number("abc")); // NaN
