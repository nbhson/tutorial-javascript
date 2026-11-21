// Object.is chậm hơn === ~2x do function call overhead
for (let i = 0; i < 1_000_000; i++) {
  Object.is(a, b); // ~2x slower than a === b
}
// Chỉ dùng khi cần SameValue semantics, không phải hot path
