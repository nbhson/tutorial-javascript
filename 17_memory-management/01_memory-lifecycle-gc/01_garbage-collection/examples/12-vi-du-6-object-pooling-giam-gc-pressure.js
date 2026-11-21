const pool = [];
function acquire() {
  return pool.length > 0 ? pool.pop() : { data: new Array(1000).fill(0) };
}
function release(obj) {
  if (pool.length < 50) pool.push(obj);
  // Ngoài 50 → obj tự GC
}
// Tái sử dụng object thay vì alloc/free liên tục
