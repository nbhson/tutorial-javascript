function Course(name, price) {
  this.name = name;
  this.price = price;
}
// Method đặt trên prototype — tất cả instance dùng chung
Course.prototype.getInfo = function () {
  return `${this.name} — ${this.price}$`;
};

const js = new Course("JavaScript", 100);
const py = new Course("Python", 80);
console.log(js.getInfo()); // "JavaScript — 100$"
console.log(py.getInfo()); // "Python — 80$"
