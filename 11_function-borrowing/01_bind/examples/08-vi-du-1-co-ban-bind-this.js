const student = { firstName: "Dang", lastName: "Son" };

function getFullName() {
  return `${this.firstName} ${this.lastName}`;
}

const getName = getFullName.bind(student);
console.log(getName()); // "Dang Son"
console.log(getName === getFullName); // false — hàm mới, vùng nhớ khác
