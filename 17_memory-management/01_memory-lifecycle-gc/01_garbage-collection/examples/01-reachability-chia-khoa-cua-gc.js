function example() {
  const obj = { data: new Array(1e6).fill(0) };
  return obj;
}
const result = example();
// Khi example() return, obj cục bộ bị pop khỏi stack
// Nhưng result vẫn giữ reference → obj vẫn reachable → KHÔNG bị GC
result = null;
// Bây giờ obj unreachable → GC sẽ thu hồi
