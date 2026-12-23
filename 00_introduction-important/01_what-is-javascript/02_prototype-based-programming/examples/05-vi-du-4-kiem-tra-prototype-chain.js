const a = {};
console.log(a.__proto__ === Object.prototype);       // true
console.log(Object.getPrototypeOf(a) === Object.prototype); // true (cách hiện đại)

// Object.create(null) — không có prototype
const b = Object.create(null);
console.log(b.__proto__);                            // undefined
console.log(Object.getPrototypeOf(b));               // null
console.log(b.toString);                             // undefined — không có method mặc định

// Custom prototype
const proto = { x: 10 };
const c = Object.create(proto);
console.log(c.x);                                    // 10 — từ prototype
console.log(Object.getPrototypeOf(c) === proto);     // true
