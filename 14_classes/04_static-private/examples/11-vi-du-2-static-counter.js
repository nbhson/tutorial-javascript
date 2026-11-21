class Counter {
  static count = 0;
  
  static inc() {
    this.count++;
  }
  
  constructor() {
    Counter.inc();
  }
}

new Counter();
new Counter();
new Counter();
console.log(Counter.count); // 3
