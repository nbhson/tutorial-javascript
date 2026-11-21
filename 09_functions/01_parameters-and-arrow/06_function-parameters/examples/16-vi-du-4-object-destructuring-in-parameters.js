// Nhận config object thay vì nhiều params
function createUser({ name = "Ẩn danh", age = 0, role = "user" } = {}) {
  return { name, age, role };
}
console.log(createUser());                    // { name: "Ẩn danh", age: 0, role: "user" }
console.log(createUser({ name: "Sơn" }));     // { name: "Sơn", age: 0, role: "user" }
console.log(createUser({ role: "admin" }));   // { name: "Ẩn danh", age: 0, role: "admin" }

// Array destructuring
function swap([a, b] = [0, 0]) {
  return [b, a];
}
console.log(swap([1, 2])); // [2, 1]
