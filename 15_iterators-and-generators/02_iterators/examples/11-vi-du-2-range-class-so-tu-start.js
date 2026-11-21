class Range {
  constructor(start, end) {
    this.start = start;
    this.end = end;
  }
  *[Symbol.iterator]() {
    for (let i = this.start; i <= this.end; i++) {
      yield i;
    }
  }
}

console.log([...new Range(1, 5)]); // [1, 2, 3, 4, 5]
for (const n of new Range(10, 12)) console.log(n); // 10, 11, 12
