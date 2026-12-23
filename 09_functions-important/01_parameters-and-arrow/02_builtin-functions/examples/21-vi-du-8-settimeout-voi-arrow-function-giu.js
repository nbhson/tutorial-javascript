const counter = {
  count: 0,
  increment() {
    setTimeout(() => {
      this.count++; // arrow giữ this của increment()
      console.log(this.count);
    }, 100);
  }
};
counter.increment(); // 1 (after 100ms)

// ❌ Nếu dùng regular function — this === window
const badCounter = {
  count: 0,
  increment() {
    setTimeout(function() {
      this.count++; // this === window, không phải badCounter
      console.log(this.count); // NaN hoặc undefined
    }, 100);
  }
};
