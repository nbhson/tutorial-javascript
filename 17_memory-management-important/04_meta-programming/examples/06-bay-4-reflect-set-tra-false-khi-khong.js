const obj = { get readonly() { return 1; } };
const proxy = new Proxy(obj, {
  set(target, prop, value) {
    return Reflect.set(target, prop, value); // false nếu non-writable
  }
});
const result = proxy.readonly = 2; // result = false, không throw!
// Cần check return value hoặc throw lỗi explicitly
