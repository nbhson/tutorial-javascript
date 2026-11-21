function* repeat(value, times) {
  for (let i = 0; i < times; i++) {
    yield value;
  }
}

console.log([...repeat('hello', 3)]); // ['hello', 'hello', 'hello']
