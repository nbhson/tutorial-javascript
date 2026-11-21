function process(fn) { fn(); }
process(store.count); // undefined — this mất trong process()
