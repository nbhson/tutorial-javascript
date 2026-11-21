Function.prototype.myBind = function (ctx, ...bindArgs) {
  const fn = this;
  return function (...rest) {
    return fn.apply(ctx, [...bindArgs, ...rest]);
  };
};
