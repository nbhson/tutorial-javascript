// ❌ Sai — circular dependency
Function.prototype.myCall = function (ctx, ...args) {
  return Function.prototype.call.call(this, ctx, ...args); // dùng call trong myCall!
};
// ✅ Đúng — dùng property attachment pattern
