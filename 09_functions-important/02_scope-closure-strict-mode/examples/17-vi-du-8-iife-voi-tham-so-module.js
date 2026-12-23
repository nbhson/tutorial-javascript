const createModule = (function() {
  let moduleCount = 0; // private counter
  return function(name) {
    moduleCount++;
    return {
      name,
      id: moduleCount,
      greet() { return `Hello from ${this.name}#${this.id}`; }
    };
  };
})();
const m1 = createModule("Alpha");
const m2 = createModule("Beta");
console.log(m1.greet()); // "Hello from Alpha#1"
console.log(m2.greet()); // "Hello from Beta#2"
// moduleCount được closure giữ — tăng dần qua các lần gọi
