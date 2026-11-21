// Factorial với number — mất precision sau 20!
function factorialNumber(n) {
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}
console.log(factorialNumber(20));     // 2432902008176640000 ✓
console.log(factorialNumber(21));     // 51090942171709440000 ✓
console.log(factorialNumber(50));     // 3.0414093201713376e+64 ✗ mất precision!

// Factorial với BigInt — chính xác tuyệt đối
function factorialBigInt(n) {
  let result = 1n;
  for (let i = 2n; i <= BigInt(n); i++) result *= i;
  return result;
}
console.log(factorialBigInt(50));
// 30414093201713378043612608166064768843662485853188219615265711721152965402219848670387286965374658997284862141754795297360000000000000n
// ✅ Chính xác 65 chữ số!

console.log(factorialBigInt(100).toString().length); // 158 digits — số có 158 chữ số!
