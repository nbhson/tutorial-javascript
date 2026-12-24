function add(a, b) { return a + b; }
const loggedAdd = new Proxy(add, {
  apply(target, thisArg, args) {
    console.log(`add(${args.join(', ')})`);
    return Reflect.apply(target, thisArg, args);
  }
});
console.log(loggedAdd(2, 3)); // "add(2, 3)" → 5
