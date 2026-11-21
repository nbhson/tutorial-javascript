// BigInt → Number (có thể mất precision!)
const num = Number(bigIntValue);

// Number → BigInt (chỉ được với số nguyên ≤ MAX_SAFE_INTEGER)
const big = BigInt(42);

// BigInt → String
const str = bigIntValue.toString(); // "9007199254740993"

// String → BigInt
const fromStr = BigInt("9007199254740993");
