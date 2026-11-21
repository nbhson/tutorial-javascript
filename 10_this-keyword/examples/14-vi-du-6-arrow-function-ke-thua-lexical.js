const counter = {
  count: 0,
  increment() {
    // arrow kế thừa this từ increment() — tức counter
    setTimeout(() => {
      this.count++;               // this vẫn là counter, không phải window
      console.log("count:", this.count);
    }, 100);
  }
};
counter.increment(); // sau 100ms in "count: 1"

// Hàm thường sẽ sai:
const counter2 = { count: 0, increment() { setTimeout(function() { this.count++; }, 100); } };
counter2.increment(); // lỗi — this.count là undefined
