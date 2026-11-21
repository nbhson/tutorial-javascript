const user = {
  name: "Sơn",
  age: 23,
  getFullName() {
    return `${this.name} Nguyễn`;
  },
};

console.log(user.name);           // "Sơn" — dot notation
console.log(user["age"]);         // 23 — bracket notation
console.log(user.getFullName());  // "Sơn Nguyễn" — method

// Dynamic key access
const key = "name";
console.log(user[key]);           // "Sơn" — dùng biến làm key
