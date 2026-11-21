const state = new Proxy({ count: 0 }, {
  set(target, key, value) {
    target[key] = value;
    updateUI(value); // auto-update
    return true;
  }
});
