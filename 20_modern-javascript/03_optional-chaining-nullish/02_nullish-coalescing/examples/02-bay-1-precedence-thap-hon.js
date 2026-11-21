const result = a && b ?? c;
// JavaScript parse là: a && (b ?? c) -- KHÔNG phải (a && b) ?? c
// Cần dấu ngoặc nếu muốn group khác
const result = (a && b) ?? c;
