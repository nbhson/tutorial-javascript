const person1 = {
  name: "Sơn",
  age: 22,
  networks: { facebook: "http://facebook.com" },  // nested object!
};

// Các cách shallow copy:
const a = { ...person1 };              // spread — ES6
const b = Object.assign({}, person1);  // Object.assign — ES6

// Đổi networks.facebook → các bản clone cũng đổi theo (vì cùng tham chiếu!)
person1.networks.facebook = "http://facebook.com/nbhson43";
console.log(a.networks.facebook);  // "http://facebook.com/nbhson43" ← DÍNH!
console.log(b.networks.facebook);  // "http://facebook.com/nbhson43" ← DÍNH!
