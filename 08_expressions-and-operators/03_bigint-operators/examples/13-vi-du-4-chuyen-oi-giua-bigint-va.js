// BigInt → Number (có thể mất precision!)
const big = 9007199254740993n;
const num = Number(big);
console.log(num); // 9007199254740992 ← mất precision!

// Number → BigInt (chỉ an toàn với số ≤ MAX_SAFE_INTEGER)
const safeNum = 42;
const safeBig = BigInt(safeNum);
console.log(safeBig); // 42n

// String → BigInt (an toàn với mọi độ dài)
const fromString = BigInt("9007199254740993");
console.log(fromString); // 9007199254740993n

// BigInt → String
console.log(big.toString()); // "9007199254740993"
