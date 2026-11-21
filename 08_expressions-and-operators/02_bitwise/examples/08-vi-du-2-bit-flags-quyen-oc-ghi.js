// Bit flags — quyền đọc ghi chạy
const READ = 1, WRITE = 2, EXEC = 4;
let perm = READ | WRITE;                    // 3 = 0011
console.log(perm & READ);                   // 1  → có quyền đọc (truthy)
console.log(perm & EXEC);                   // 0  → không có quyền chạy (falsy)

// Thêm quyền EXEC
perm |= EXEC;                               // 7 = 0111
console.log(perm & EXEC);                   // 4  → giờ có quyền chạy

// Tắt quyền WRITE
perm &= ~WRITE;                             // 5 = 0101
console.log(perm & WRITE);                  // 0  → đã tắt quyền viết
