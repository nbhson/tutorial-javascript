function calculator(op, a, b) {
  switch(op) {
    case "add": return a + b;
    case "sub": return a - b;
    case "mul": return a * b;
    case "div": return a / b;
  }
}

const add = calculator.bind(null, "add");
const mul = calculator.bind(null, "mul");

console.log(add(5, 3));   // 8
console.log(mul(5, 3));   // 15
console.log(add(10, 20)); // 30
