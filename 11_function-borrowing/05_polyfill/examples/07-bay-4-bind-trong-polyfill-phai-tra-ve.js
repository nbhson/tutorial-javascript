// ❌ Sai — return kết quả ngay
Function.prototype.myBind = function (ctx) {
  return this.call(ctx); // gọi ngay, không phải bind
};
// ✅ Đúng — return function mới
Function.prototype.myBind = function (ctx) {
  const fn = this;
  return function (...args) { return fn.call(ctx, ...args); };
};
