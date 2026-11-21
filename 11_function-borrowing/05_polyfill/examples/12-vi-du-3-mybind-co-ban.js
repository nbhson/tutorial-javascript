Function.prototype.myBind = function (ctx, ...bindArgs) {
  const fn = this;
  return function (...rest) {
    return fn.apply(ctx, [...bindArgs, ...rest]);
  };
};

const person = { name: "Alice" };
function introduce(greeting) {
  return `${greeting}, I'm ${this.name}`;
}
const bound = introduce.myBind(person, "Hi");
console.log(bound()); // "Hi, I'm Alice"
console.log(bound === introduce); // false — different function
