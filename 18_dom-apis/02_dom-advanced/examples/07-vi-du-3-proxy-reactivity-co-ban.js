const state = new Proxy({ count: 0 }, {
  set(target, key, value) {
    target[key] = value;
    document.getElementById('counter').innerText = `Số lần click: ${value}`;
    return true;
  }
});

document.getElementById('clickButton').addEventListener('click', () => {
  state.count += 1; // UI tự đổi qua proxy set trap
});
