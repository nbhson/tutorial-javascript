class MathHelper {
  static add(a, b) { return a + b; }
  static multiply(a, b) { return a * b; }
  static PI = 3.14159265359;
}

console.log(MathHelper.add(2, 3));      // 5
console.log(MathHelper.PI);             // 3.14159265359
// console.log((new MathHelper()).add(2,3)); // ❌ TypeError
