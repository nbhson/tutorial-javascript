function Course(name, price) {
  this.name = name;
  this.price = price;
}
Course.prototype.getName = function() {
  return this.name;
};
