class Course {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }
}

// Thêm method từ bên ngoài class definition
Course.prototype.info = function () {
  return `${this.name} — ${this.price}$`;
};

const c = new Course("HTML", "Free");
console.log(c.info()); // "HTML — Free$"
console.log(c instanceof Course); // true
console.log(Course.prototype.isPrototypeOf(c)); // true
