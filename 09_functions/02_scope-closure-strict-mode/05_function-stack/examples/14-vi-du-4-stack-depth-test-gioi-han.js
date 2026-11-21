function countDepth(fn, depth = 0) {
  try {
    return countDepth(fn, depth + 1);
  } catch (e) {
    return depth; // stack overflow tại depth này
  }
}
// ⚠️ Không chạy hàm này — sẽ crash!
// Trên Chrome/Node: ~10,000-15,000 frames
// Trên Firefox SpiderMonkey: ~50,000+ frames
