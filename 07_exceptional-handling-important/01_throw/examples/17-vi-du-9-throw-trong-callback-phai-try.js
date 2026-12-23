function processCallbacks(callbacks) {
  for (const cb of callbacks) {
    try {
      cb(); // nếu cb throw, chỉ ảnh hưởng callback đó
    } catch (e) {
      console.error("Callback error:", e.message);
    }
  }
}
