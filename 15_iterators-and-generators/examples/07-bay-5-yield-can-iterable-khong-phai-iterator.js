function* outer() {
  yield* [1, 2, 3]; // ✅ delegate sang array
  yield* "abc";     // ✅ delegate sang string (iterable)
  // yield* 42;     // ❌ TypeError: 42 is not iterable
}
