// Number mất precision ở đây
console.log(9007199254740991);       // 9007199254740991
console.log(9007199254740991 + 1);   // 9007199254740992 ← sai! Number không phân biệt được
console.log(9007199254740991 + 2);   // 9007199254740992 ← vẫn sai!

// BigInt chính xác
console.log(9007199254740991n);      // 9007199254740991n
console.log(9007199254740991n + 1n); // 9007199254740992n ✓
console.log(9007199254740991n + 2n); // 9007199254740993n ✓
