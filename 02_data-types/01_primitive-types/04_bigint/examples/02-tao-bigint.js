// Cách 1: hậu tố `n` trên numeric literal (ES2020)
const big = 9007199254740993n;
console.log(typeof big);       // "bigint"

// Cách 2: hàm khởi tạo BigInt()
const viaCtor = BigInt("9007199254740993");
const viaNum = BigInt(42);     // chuyển number → bigint
console.log(viaCtor === viaNum + 9007199254740951n); // true

// Cách 3: từ binary/octal/hex literal
const binBig = 0b10n;          // BigInt từ binary
const hexBig = 0xFFn;          // BigInt từ hex
console.log(binBig, hexBig);   // 2n 255n
