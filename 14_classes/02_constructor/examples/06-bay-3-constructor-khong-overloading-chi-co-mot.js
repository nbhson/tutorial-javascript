class Point {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }
  // constructor(x) { ... } // ❌ SyntaxError — duplicate constructor
}
// Fix: dùng default parameters hoặc static factory method
class Point {
  constructor(x, y = 0) {
    this.x = x;
    this.y = y;
  }
}
