const teacher = {
  firstName: "Thu",
  lastName: "Minh",
  introduce() {
    return `Tôi tên là ${this.firstName} ${this.lastName}`;
  }
};

const student = { firstName: "Nam", lastName: "Anh" };

console.log(teacher.introduce());           // "Tôi tên là Thu Minh"
console.log(teacher.introduce.call(student)); // "Tôi tên là Nam Anh"
