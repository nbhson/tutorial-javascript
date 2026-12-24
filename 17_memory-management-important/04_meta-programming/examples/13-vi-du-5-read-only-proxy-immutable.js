function readonly(obj) {
  return new Proxy(obj, {
    set(_target, prop, _value) {
      throw new TypeError(`Cannot set readonly property: ${String(prop)}`);
    }
  });
}
const state = readonly({ count: 0, name: 'app' });
state.count = 1; // ❌ TypeError: Cannot set readonly property: count
