const target = { message: 'Hello' };
const handler = {
  get(trapTarget, prop, receiver) {
    console.log(`Đã đọc property: ${prop}`);
    return Reflect.get(trapTarget, prop, receiver); // forward default
  },
  set(trapTarget, prop, value, receiver) {
    console.log(`Đã gán property: ${prop} = ${value}`);
    return Reflect.set(trapTarget, prop, value, receiver); // forward default
  }
};
const proxy = new Proxy(target, handler);
console.log(proxy.message); // "Đã đọc property: message" → "Hello"
proxy.message = 'World';    // "Đã gán property: message = World"
