// ❌ SyntaxError — { } bị hiểu là function body
const badUser = name => { name: name, id: 1 };

// ✅ Đúng — () bọc object
const goodUser = name => ({ name, id: 1 });
console.log(goodUser("Sơn")); // { name: "Sơn", id: 1 }

// Ứng dụng: factory function
const createStudent = (name, grade) => ({
  name,
  grade,
  toString() { return `${name} - lớp ${grade}`; }
});
console.log(createStudent("Sơn", 12).toString()); // "Sơn - lớp 12"
