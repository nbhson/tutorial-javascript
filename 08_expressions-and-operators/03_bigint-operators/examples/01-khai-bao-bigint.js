// Literal syntax — thêm "n" ở cuối
const big = 9007199254740993n;

// Constructor — từ string hoặc number
const fromString = BigInt("9007199254740993");
const fromNumber = BigInt(42); // chỉ an toàn với số ≤ MAX_SAFE_INTEGER

// ❌ Không được: BigInt(0.5) — throw TypeError (chỉ accept integer)
