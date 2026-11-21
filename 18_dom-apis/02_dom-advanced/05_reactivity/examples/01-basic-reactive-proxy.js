const state = new Proxy(
  { count: 0 },
  {
    set(target, key, value) {
      target[key] = value;                            // lưu state
      document.getElementById('counter').innerText =
        `Số lần click: ${value}`;                     // tự cập nhật UI
      return true;                                    // báo gán thành công
    },
  }
);

document.getElementById('clickButton')
  .addEventListener('click', () => { state.count += 1; });  // UI tự đổi
