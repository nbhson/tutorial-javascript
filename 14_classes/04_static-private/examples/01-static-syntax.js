class Counter {
  static count = 0;           // static field (ES2022)
  
  static increment() {
    this.count++;             // this = Counter class
  }
  
  static reset() {
    this.count = 0;
  }
}

Counter.increment();
console.log(Counter.count); // 1
