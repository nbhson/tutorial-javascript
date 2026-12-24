const state = { count: 0 };
const proxy = new Proxy(state, {
  set(target, key, value) {
    console.log(`set ${key} = ${value}`);
    target[key] = value;
    updateUI(); // tự động cập nhật UI
    return true;
  }
});
proxy.count++; // set count = 1 → UI tự cập nhật
