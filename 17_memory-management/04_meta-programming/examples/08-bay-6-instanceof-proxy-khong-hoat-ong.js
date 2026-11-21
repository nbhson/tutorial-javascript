const proxy = new Proxy({}, handler);
console.log(proxy instanceof Object); // true (proxy forwards to target)
// Nhưng Object.getPrototypeOf(proxy) !== Object.prototype nếu handler can thiệp
