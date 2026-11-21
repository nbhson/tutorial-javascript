// Demonstrate Number precision loss
const bigNum = 9007199254740993;
console.log(bigNum);           // 9007199254740992 ← mất precision!
console.log(bigNum + 1);       // 9007199254740992 ← vẫn vậy, không tăng!
console.log(bigNum === bigNum + 2); // true ← sai! hai số khác nhau nhưng === true

// BigInt correct
const bigBig = 9007199254740993n;
console.log(bigBig);           // 9007199254740993n ✓
console.log(bigBig + 1n);      // 9007199254740994n ✓
console.log(bigBig === bigBig + 2n); // false ✓
