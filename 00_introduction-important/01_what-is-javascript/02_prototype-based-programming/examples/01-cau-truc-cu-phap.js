// Cách 1: Object literal
const person = {};
person.tên = "Sơn";
person.chào = function () {
  return `Xin chào, tôi là ${this.tên}`;
};

// Cách 2: Object.create — kế thừa tường minh
const độngVật = {
  thở() { console.log("thở bằng phổi"); },
};
const chó = Object.create(độngVật);
chô.tên = "Buddy";
chó.thở(); // "thở bằng phổi" — từ prototype

// Cách 3: Constructor function + prototype
function Người(tên, tuổi) {
  this.tên = tên;
  this.tuổi = tuổi;
}
// Gắn method chung vào prototype — tiết kiệm bộ nhớ
Người.prototype.chào = function () {
  return `Tôi là ${this.tên}, ${this.tuổi} tuổi`;
};
const ngườIMới = new Người("Hoa", 25);

// Cách 4: ES6 class (syntactic sugar)
class NgườiTuyendt {
  constructor(tên, tuổi) {
    this.tên = tên;
    this.tuổi = tuổi;
  }
  chào() {
    return `Tôi là ${this.tên}, ${this.tuổi} tuổi`;
  }
}
// Về bản chất: class → constructor function + prototype methods
