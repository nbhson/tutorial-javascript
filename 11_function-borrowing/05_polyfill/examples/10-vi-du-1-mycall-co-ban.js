// Polyfill myCall
Function.prototype.myCall = function (ctx, ...args) {
  ctx = ctx || globalThis;
  const key = Symbol("fn");
  ctx[key] = this;
  const result = ctx[key](...args);
  delete ctx[key];
  return result;
};

const obj = { name: "Sơn" };
function hi() { console.log(this.name); }
hi.myCall(obj); // Sơn
