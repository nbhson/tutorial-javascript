const maxSafe = Number.MAX_SAFE_INTEGER;
console.log(maxSafe);             // 9007199254740991
console.log(maxSafe + 1);         // 9007199254740992 ✓
console.log(maxSafe + 2);         // 9007199254740992 ✗ mất chính xác!
console.log(maxSafe + 3);         // 9007199254740994 ✗

// BigInt không có giới hạn này
const bigA = 9007199254740991n;
const bigB = 9007199254740992n;
const bigC = 9007199254740993n;
console.log(bigA + 1n);           // 9007199254740992n ✓
console.log(bigA + 2n);           // 9007199254740993n ✓ chính xác!
console.log(bigA + 3n);           // 9007199254740994n ✓
