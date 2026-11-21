// Class syntax (ES6)
class SinhViên {
  constructor(tên, mãSinhViên) {
    this.tên = tên;
    this.mãSinhViên = mãSinhViên;
  }
  // Method được đặt lên SinhViên.prototype, KHÔNG phải từng instance
  giớiThiệu() {
    return `Tôi là ${this.tên}, mã SV: ${this.mãSinhViên}`;
  }
}

const sv1 = new SinhViên("Lan", "SV001");
const sv2 = new SinhViên("Mai", "SV002");

// Cả hai dùng chung một phương thức trên prototype
console.log(sv1.giớiThiệu === sv2.giớiThiệu);        // true
console.log(Object.getPrototypeOf(sv1) === SinhViên.prototype); // true

// ES6 class thực chất compiler-transpile thành:
// function SinhViên(tên, mãSinhViên) { this.tên = tên; ... }
// SinhViên.prototype.giớiThiệu = function() { ... }
