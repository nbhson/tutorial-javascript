function User(firstName, lastName, avatar) {
  this.firstName = firstName;   // this trỏ đến object vừa tạo
  this.lastName = lastName;
  this.avatar = avatar;
  // Method trong constructor — MỖI instance có bản sao riêng
  this.getFullName = function () {
    return `${this.firstName} ${this.lastName}`;
  };
}

var teacher = new User("Sơn", "Đặng", "avatar_1");
var student = new User("Sơn", "Nguyễn", "avatar_1");

teacher.luong = "10.000.000đ";   // property của riêng teacher
student.title = "Học sinh giỏi"; // property của riêng student
console.log(teacher.getFullName()); // Sơn Đặng
console.log(student.getFullName()); // Sơn Nguyễn
