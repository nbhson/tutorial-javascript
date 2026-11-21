function* gen() {
  yield* 42;  // ❌ TypeError: 42 is not iterable
  yield* [1, 2]; // ✅
}
