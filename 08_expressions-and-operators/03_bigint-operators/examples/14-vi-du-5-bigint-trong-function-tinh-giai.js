function factorial(n) {
  let result = 1n;
  for (let i = 2n; i <= BigInt(n); i++) {
    result *= i;
  }
  return result;
}

console.log(factorial(50)); // 30414093201713378043612608166064768843612604160768000000000000n
console.log(factorial(100)); // 933262154439441526816992388562667004907159682643816214685929638952175999932299156089414640671394971074233120827223758251185210916864000000000000000000000000n

// So với Number — mất precision từ 21!
console.log(factorial(20)); // 2432902008176640000n ✓
// console.log(20!); using Number: 2432902008176640000 ← đúng
// console.log(21!); using Number: 51090942171709440000 ← SAI (Number losing precision)
