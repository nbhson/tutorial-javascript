const circular = { name: "parent" };
circular.self = circular; // self-reference!

// ❌ JSON.stringify(circular) → TypeError: Converting circular structure to JSON

// ✅ Tùy chọn 1: replacer để bỏ circular ref
console.log(JSON.stringify(circular, (key, value) => {
  if (key === "self") return "[Circular]";
  return value;
}));
// {"name":"parent","self":"[Circular]"}

// ✅ Tùy chọn 2: thư viện flatted xử lý circular reference
// npm install flatted
// const { stringify, parse } = require("flatted");
// stringify(circular); // {"0":{"name":"parent","self":"$0"}}
