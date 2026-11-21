const obj = {
  name: "Detached Demo",
  hi() {
    console.log("Current this.name:", this.name);
  }
};

console.log("--- Gọi qua obj ---");
obj.hi(); // "Current this.name: Detached Demo"

console.log("--- Gọi qua biến detached ---");
const fn = obj.hi;
fn(); // "Current this.name: undefined" — THIS LÀ LỖI PHỔ BIẾN
