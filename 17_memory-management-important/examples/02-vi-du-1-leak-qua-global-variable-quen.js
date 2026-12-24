function leak() {
  globalArr = new Array(1e6).fill(0); // ❌ thiếu var/let/const → biến global
}
leak();
// globalArr tồn tại mãi, GC không thể dọn
