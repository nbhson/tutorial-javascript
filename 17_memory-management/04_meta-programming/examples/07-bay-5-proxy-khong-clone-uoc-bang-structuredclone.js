const proxy = new Proxy({ a: 1 }, handler);
structuredClone(proxy); // ❌ TypeError: Could not create a cloned copy of a Proxy object
// Fix: clone target trước, không clone proxy
