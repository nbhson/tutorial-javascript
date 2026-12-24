// Tạo object đồng dạng → cùng hidden class → access nhanh
function Person(name, age) {
  this.name = name;  // offset 0
  this.age = age;    // offset 1
}
const p1 = new Person('Alice', 30);
const p2 = new Person('Bob', 25);
// p1 và p2 cùng shape → V8 tái sử dụng hidden class

// Hỏng: thêm property khác thứ tự
const p3 = new Person('Carol', 28);
p3.city = 'Hanoi'; // tạo hidden class mới cho p3 → deopt
