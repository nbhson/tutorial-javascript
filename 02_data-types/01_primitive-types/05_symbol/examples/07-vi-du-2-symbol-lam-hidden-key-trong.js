const s1 = Symbol("id");
const s2 = Symbol("name");
const obj = {
  name: "A",
  [s1]: 42,
  [s2]: "hidden-name",
};

console.log(Object.keys(obj));                    // ["name"] — chỉ string keys
console.log(Object.getOwnPropertyNames(obj));      // ["name"]
console.log(Object.getOwnPropertySymbols(obj));    // [Symbol(id), Symbol(name)]

console.log(obj[s1]);                              // 42 — truy cập bằng symbol variable
console.log(obj[s2]);                              // "hidden-name"

// JSON bỏ qua symbol keys
console.log(JSON.stringify(obj));                  // {"name":"A"} — s1, s2 biến mất!
