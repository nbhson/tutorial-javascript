Function.prototype.myCall = function (ctx, ...args) {
  ctx = ctx || globalThis;        // fallback global
  const key = Symbol("fn");       // unique key tránh clash
  ctx[key] = this;                // attach function as property
  const result = ctx[key](...args); // call with correct this
  delete ctx[key];                // cleanup
  return result;
};
