Function.prototype.myApply = function (ctx, argsArray) {
  ctx = ctx || globalThis;
  const key = Symbol("fn");
  ctx[key] = this;
  const result = argsArray 
    ? ctx[key](...argsArray)      // spread array
    : ctx[key]();                 // no args
  delete ctx[key];
  return result;
};
