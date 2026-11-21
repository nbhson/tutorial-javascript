Function.prototype.myCall = function (ctx, ...args) {
  ctx = ctx || globalThis;
  const key = Symbol("fn");
  ctx[key] = this;
  const result = ctx[key](...args);
  delete ctx[key];
  return result;
};

const obj = { name: "Polyfill" };
function say() { console.log(this.name); }
say.myCall(obj); // "Polyfill"
