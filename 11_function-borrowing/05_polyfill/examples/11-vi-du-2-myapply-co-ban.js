Function.prototype.myApply = function (ctx, argsArray) {
  ctx = ctx || globalThis;
  const key = Symbol("fn");
  ctx[key] = this;
  const result = argsArray ? ctx[key](...argsArray) : ctx[key]();
  delete ctx[key];
  return result;
};

const user = { prefix: "Mr." };
function greet(title, name) {
  return `${this.prefix} ${title} ${name}`;
}
console.log(greet.myApply(user, ["Dr.", "Smith"])); // "Mr. Dr. Smith"
