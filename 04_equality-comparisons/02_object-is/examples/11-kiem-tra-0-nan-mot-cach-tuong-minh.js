// Tại sao phải Object.is mà không dùng ===?
console.log(-0 === 0);            // true — vô dụng để phát hiện -0
console.log(Object.is(-0, -0));   // true
console.log(Object.is(-0, 0));    // false ← cách duy nhất để phát hiện -0

// Kiểm tra NaN:
console.log(NaN === NaN);         // false — vô dụng
console.log(NaN !== NaN);         // true — mẹo cũ
console.log(Object.is(NaN, NaN)); // true
console.log(Number.isNaN(NaN));   // true — cách ưa dùng ngày nay

// Lưu ý global isNaN vs Number.isNaN:
console.log(isNaN("hello"));        // true! — ép kiểu "NaN" → NaN trước
console.log(Number.isNaN("hello")); // false — không ép kiểu, đúng nghĩa hơn
