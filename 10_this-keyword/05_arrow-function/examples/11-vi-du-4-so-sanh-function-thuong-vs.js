const app = {
  count: 0,

  // ❌ Function thường — this = window trong setTimeout
  incrementBad() {
    setInterval(function () {
      this.count++; // TypeError: Cannot read properties of undefined
    }, 1000);
  },

  // ✅ Arrow — this = app
  incrementGood() {
    setInterval(() => {
      this.count++; // ✅ this vẫn là app
      console.log("count:", this.count);
    }, 1000);
  }
};
