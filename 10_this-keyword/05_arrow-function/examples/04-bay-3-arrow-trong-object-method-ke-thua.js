const counter = {
  count: 0,
  increment() {
    setTimeout(() => {
      this.count++; // ✅ this = counter (kế thừa từ increment)
    }, 100);
  }
};
