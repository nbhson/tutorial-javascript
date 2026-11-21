// 1. Iterator helper là one-shot — dùng lại sẽ rỗng
const it = [1, 2, 3].values().map(x => x * 2);
console.log([...it]); // [2, 4, 6]
console.log([...it]); // [] — đã hết!

// 2. Array method KHÔNG lazy — vẫn tạo mảng trung gian
[1, 2, 3].map(x => x * 2).filter(x => x > 2); // 2 mảng trung gian
[1, 2, 3].values().map(x => x * 2).filter(x => x > 2); // 0 mảng trung gian

// 3. Chỉ gọi được trên Iterator object, không phải iterable thô
[1, 2, 3].map(x => x);            // Array#map (eager, trên Array)
[1, 2, 3].values().map(x => x);   // Iterator#map (lazy)
