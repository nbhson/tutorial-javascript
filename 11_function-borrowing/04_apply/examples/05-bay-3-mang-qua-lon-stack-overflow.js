const hugeArray = new Array(1000000).fill(1);
Math.max.apply(null, hugeArray); // RangeError: Maximum call stack size exceeded
// Fix: dùng loop hoặc reduce
console.log(hugeArray.reduce((a, b) => Math.max(a, b)));
