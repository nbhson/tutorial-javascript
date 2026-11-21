function createObservable(initialState) {
  const state = { ...initialState };
  const subscribers = new Set();
  
  return new Proxy(state, {
    set(target, key, value) {
      const oldVal = target[key];
      target[key] = value;
      if (oldVal !== value) {
        subscribers.forEach(fn => fn(key, value, oldVal));
      }
      return true;
    },
    subscribe(fn) {
      subscribers.add(fn);
      return () => subscribers.delete(fn);
    }
  });
}

const observable = createObservable({ count: 0, theme: 'light' });
observable.subscribe((key, newValue, oldValue) => {
  console.log(`${key}: ${oldValue} → ${newValue}`);
});
observable.count++; // logs: "count: 0 → 1"
