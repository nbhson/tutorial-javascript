   // Number mất precision
   console.log(9007199254740993);    // 9007199254740992 ← sai!
   console.log(9007199254740993 + 1); // 9007199254740992 ← vẫn sai!

   // BigInt chính xác
   console.log(9007199254740993n);         // 9007199254740992n ✓
   console.log(9007199254740993n + 1n);    // 9007199254740994n ✓
