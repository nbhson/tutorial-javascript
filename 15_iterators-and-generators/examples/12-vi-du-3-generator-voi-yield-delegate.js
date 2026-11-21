function* letters() {
  yield* 'abc';   // delegate string → 'a', 'b', 'c'
  yield 'x';
  yield* [1, 2];  // delegate array → 1, 2
}
console.log([...letters()]); // ['a', 'b', 'c', 'x', 1, 2]
