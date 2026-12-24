const config = { timeout: 5000 };
const proxy = new Proxy(config, {
  get(target, prop) {
    if (!(prop in target)) {
      return `Default for ${prop}`; // trả default thay vì undefined
    }
    return Reflect.get(target, prop);
  }
});
console.log(proxy.timeout);      // 5000
console.log(proxy.retries);      // "Default for retries" — không undefined
console.log(proxy.unknownProp);  // "Default for unknownProp"
