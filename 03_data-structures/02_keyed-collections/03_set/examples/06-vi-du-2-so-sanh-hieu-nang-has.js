const n = 100_000;
const arr = Array.from({ length: n }, (_, i) => i);
const set = new Set(arr);
const target = n - 1;

console.time("array includes");
arr.includes(target); // O(n) — duyệt gần hết mảng
console.timeEnd("array includes");

console.time("set has");
set.has(target); // O(1) — hash lookup
console.timeEnd("set has");
// Trên máy phổ thông: array ~vài ms, set ~vài microsecond (hàng trăm lần nhanh hơn)
