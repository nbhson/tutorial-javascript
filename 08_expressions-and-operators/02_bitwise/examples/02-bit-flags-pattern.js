const READ    = 1;  // 0001
const WRITE   = 2;  // 0010
const EXEC    = 4;  // 0100
const DELETE  = 8;  // 1000

let perm = READ | WRITE;      // 0011 = 3 — có READ và WRITE
perm |= EXEC;                  // 0111 = 7 — thêm EXEC
perm &= ~EXEC;                 // 0011 = 3 — tắt EXEC
const hasRead = (perm & READ) !== 0; // true
const hasExec = (perm & EXEC) !== 0; // false
