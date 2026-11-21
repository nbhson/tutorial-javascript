// new Student();        // ❌ ReferenceError — class có TDZ
// class Student {}      // sai thứ tự

class Student {
  constructor(name) {
    this.name = name;
  }
  introduce() {
    return `Tôi là ${this.name}`;
  }
}

const sv = new Student("Lan");
console.log(sv.introduce());  // "Tôi là Lan"
// Đặt class trước khi dùng — tránh TDZ
