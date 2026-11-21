const state = { count: 0 };
const proxy = new Proxy(state, {
  set(target, key, value) {
    target[key] = value;
    document.getElementById('counter').textContent = value;
    return true;
  }
});
document.getElementById('btn').addEventListener('click', () => {
  proxy.count++; // UI tự cập nhật
});
