// Tạo object trống, thêm thuộc tính động
const person = {};
person.tên = "Nguyễn Văn A";
person.nămSinh = 1990;
person.chào = function () {
  return `Xin chào, tôi là ${this.tên}, sinh năm ${this.nămSinh}`;
};
console.log(person.chào());          // "Xin chào, tôi là Nguyễn Văn A, sinh năm 1990"

// Kiểm tra prototype chain
console.log(Object.getPrototypeOf(person) === Object.prototype); // true
