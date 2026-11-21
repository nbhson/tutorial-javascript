function multiply(a, b, c) {
  return a * b * c;
}

// Currying: chốt từng đối số
const double = multiply.bind(null, 2);
const triple = double.bind(null, 3);
console.log(triple(5)); // 30 (2 * 3 * 5)
