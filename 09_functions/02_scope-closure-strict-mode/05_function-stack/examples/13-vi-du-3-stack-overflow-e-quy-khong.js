function infiniteRecursion() {
  infiniteRecursion(); // không có base case — forever pushing onto stack
}
infiniteRecursion();
// RangeError: Maximum call stack size exceeded
//     at infiniteRecursion (<anonymous>:2:3)
//     at infiniteRecursion (<anonymous>:2:3)
//     ... (many more frames)
