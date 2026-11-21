// Cách cũ: function constructor + prototype
function Course(name, price) {
  this.name = name;
  this.price = price;
}
Course.prototype.getName = function() {
  return this.name;
};
Course.prototype.getPrice = function() {
  return this.price;
};

// Cách mới: class (tương đương)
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
