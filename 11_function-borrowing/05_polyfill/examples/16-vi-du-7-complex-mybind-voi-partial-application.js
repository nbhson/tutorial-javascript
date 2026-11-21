Function.prototype.myBind = function (ctx, ...boundArgs) {
  const fn = this;
  return function (...callArgs) {
    // Ghép boundArgs + callArgs
    return fn.apply(ctx, [...boundArgs, ...callArgs]);
  };
};

function multiply(a, b, c) { return a * b * c; }
const double = multiply.myBind(null, 2);
console.log(double(3, 5)); // 30 (2 * 3 * 5) — boundArgs=[2], callArgs=[3,5]
