function Car(color) { this.color = color; }
const c = Car("red");  // ❌ gán vào window/globalThis
const d = new Car("blue");  // ✅ d.color = "blue"
