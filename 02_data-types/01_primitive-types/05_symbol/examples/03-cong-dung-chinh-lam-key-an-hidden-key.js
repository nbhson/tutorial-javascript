const s1 = Symbol("id");
const obj = {
  name: "A",
  [s1]: 42,               // computed property key — symbol key
};

console.log(Object.keys(obj));               // ["name"] ← không thấy s1
console.log(Object.getOwnPropertySymbols(obj)); // [Symbol(id)] ← chỉ thấy qua API này
console.log(obj[s1]);                        // 42 — truy cập bằng chính biến symbol
