console.log(5 & 1, 5 | 1, 5 ^ 1, ~5, 5 << 1, 5 >> 1, -5 >>> 1);
// => 1 5 4 -6 10 2 2147483645

// Bit flags — quyền đọc ghi chạy
const READ = 1, WRITE = 2, EXEC = 4;
let perm = READ | WRITE; // 3
console.log(perm & READ); // 1  → có quyền đọc
console.log(perm & EXEC); // 0  → không có quyền chạy
