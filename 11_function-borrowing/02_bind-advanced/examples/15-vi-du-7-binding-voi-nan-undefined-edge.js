function identity(x) { return x; }

// Bind với null/undefined
const fn1 = identity.bind(null);
fn1(42); // 42 — thisArg không dùng trong identity()

const fn2 = identity.bind(undefined);
fn2(42); // 42

// Nhưng với method cần this
const obj = { val: 1, get() { return this.val; } };
const getter = obj.get.bind(null);
getter(); // undefined (non-strict) hoặc throw (strict)
