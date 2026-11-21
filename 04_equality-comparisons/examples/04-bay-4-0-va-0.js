-0 === +0     // true
Object.is(-0, +0) // false
1 / -0 === 1 / +0 // true (cùng NaN-ish)
1 / -0 < 0    // true — phân biệt được qua phép chia
