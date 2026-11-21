class Counter {
  static count = 0;           // static field (ES2022)
  
  static increment() {
    Counter.count++;
  }
  
  static reset() {
    Counter.count = 0;
  }
}

Counter.increment();
Counter.increment();
console.log(Counter.count); // 2
