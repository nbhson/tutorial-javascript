// AND — chỉ giữ bit khi cả hai đều 1
5 & 1  // 101 & 001 = 001 = 1

// OR — giữ bit khi ít nhất một là 1
5 | 1  // 101 | 001 = 101 = 5

// XOR — giữ bit khi chỉ một là 1
5 ^ 1  // 101 ^ 001 = 100 = 4

// NOT — đảo tất cả bit
~5     // ~000...0101 = 111...1010 = -6 (two's complement)

// Shift trái — nhân 2^n
5 << 1 // 1010 = 10 (5 × 2)
5 << 2 // 10100 = 20 (5 × 4)

// Shift phải có dấu — chia 2^n, giữ sign
5 >> 1 // 10 = 2 (5 ÷ 2, làm tròn xuống)
-5 >> 1 // -3 (-5 ÷ 2, làm tròn xuống)

// Shift phải không dấu — chia 2^n, fill 0
-5 >>> 1 // 2147483645 (bit dấu bị mất, coi như số dương)
