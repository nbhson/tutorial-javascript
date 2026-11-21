class Course {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }
  getName() {
    return this.name;
  }
  getPrice() {
    return this.price;
  }
}

const js = new Course("JavaScript", 100);
const py = new Course("Python", 80);

console.log(js.getName()); // "JavaScript"
console.log(py.getPrice()); // 80
console.log(js instanceof Course); // true
