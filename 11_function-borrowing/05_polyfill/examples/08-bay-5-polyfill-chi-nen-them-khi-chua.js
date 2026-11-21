// ❌ Override built-in — nguy hiểm
Function.prototype.call = function (...) { ... };
// ✅ Chỉ thêm nếu chưa có
if (!Function.prototype.myCall) {
  Function.prototype.myCall = function (...) { ... };
}
