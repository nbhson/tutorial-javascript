// Primitive parameter — copy by value
function increment(n) {
  n = n + 1;
  console.log("inside:", n); // 11
}
let num = 10;
increment(num);
console.log("outside:", num); // 10 — không đổi!

// Object parameter — copy by reference (mutation possible)
function updateAge(user) {
  user.age = 26;
  console.log("inside:", user.age); // 26
}
const person = { name: "Hoa", age: 25 };
updateAge(person);
console.log("outside:", person.age); // 26 — đổi thật!

// Safe: truyền bản sao vào hàm mutate
function safeUpdate(user) {
  const copy = { ...user };    // shallow copy
  copy.age = 26;
  return copy;                 // return new object
}
const updated = safeUpdate(person);
console.log(person.age);     // 25 — gốc không đổi
console.log(updated.age);    // 26 — copy đã đổi
