const teacher = {
  firstName: "Minh",
  lastName: "Thao",
  getFullName() {
    return `${this.firstName} ${this.lastName}`;
  },
};

const student = { firstName: "Dang", lastName: "Son" };

console.log(teacher.getFullName());                 // Minh Thao (own)
console.log(teacher.getFullName.call(student));     // Dang Son (mượn + call)
console.log(teacher.getFullName.apply(student));    // Dang Son (mượn + apply)
const bound = teacher.getFullName.bind(student);
console.log(bound());                               // Dang Son (hàm mới)
