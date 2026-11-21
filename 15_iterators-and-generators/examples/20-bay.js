// One-shot — dùng lại iterator sẽ rỗng
const it = [1, 2, 3].values().map(x => x);
[...it]; // [1, 2, 3]
[...it]; // [] ❌ — phải tạo pipeline mới

// Chỉ có trên Iterator object, không phải iterable thô
[1, 2, 3].map(x => x);          // Array#map (eager)
[1, 2, 3].values().map(x => x); // Iterator#map (lazy)
