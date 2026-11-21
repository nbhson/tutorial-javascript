// 1. Tham số là iterator/iterable — KHÔNG phải giá trị
Iterator.concat([1, 2], [3, 4]); // ❌ array là iterable nhưng concat bọc từng PHẦN TỬ?
// Đúng: phải truyền iterator:
Iterator.concat([1, 2].values(), [3, 4].values()).toArray(); // [1, 2, 3, 4]

// 2. Kết quả là iterator mới — dùng một lần (one-shot), như mọi iterator helpers
