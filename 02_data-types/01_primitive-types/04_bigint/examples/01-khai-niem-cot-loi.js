const maxSafe = Number.MAX_SAFE_INTEGER;
console.log(maxSafe);          // 9007199254740991
console.log(maxSafe + 1);      // 9007199254740992 ✓
console.log(maxSafe + 2);      // 9007199254740992 ✗ — mất chính xác!
//                        ^^^—đáng lẽ phải là 9007199254740993
