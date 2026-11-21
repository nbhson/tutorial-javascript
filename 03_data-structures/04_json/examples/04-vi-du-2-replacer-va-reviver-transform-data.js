const user = { name: "Sơn", age: 23, scores: [90, 85] };

// Replacer: chỉ export key "name"
console.log(JSON.stringify(user, ["name"], 2));
// { "name": "Sơn" }

// Replacer: transform giá trị (Nhân đôi age)
console.log(JSON.stringify(user, (key, value) => {
  if (key === "age") return value * 2;
  return value;
}, 2));
// { "name": "Sơn", "age": 46, "scores": [90, 85] }

// Reviver: khôi phục Date từ ISO string
const event = { name: "Meeting", time: new Date() };
const json = JSON.stringify(event);
const restored = JSON.parse(json, (key, value) => {
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}T/.test(value)) {
    return new Date(value);
  }
  return value;
});
console.log(restored.time instanceof Date); // true
