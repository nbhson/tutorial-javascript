class Timer {
  constructor(label) {
    this.label = label;
    this.count = 0;
    // Arrow field method — tự động bind this
    this.tick = () => {
      this.count++;
      console.log(`${this.label}: ${this.count}`);
    };
  }
}
const t = new Timer("Clock");
setInterval(t.tick, 1000); // ✅ this vẫn là t
