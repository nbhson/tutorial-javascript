function init() {
  leaked = new Array(1e6).fill(0); // ❌ thiếu let → global leak
}
init();
// leaked tồn tại mãi trên window, GC không bao giờ dọn
