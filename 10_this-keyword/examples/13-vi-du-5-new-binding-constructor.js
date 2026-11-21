function Book(title, pages) {
  this.title = title;      // this = object mới
  this.pages = pages;
}
const novel = new Book("Đắc Nhân Tâm", 300);
console.log(novel.title); // "Đắc Nhân Tâm"

// Tương đương với function expression + prototype
function Dog(name) {
  this.name = name;
}
Dog.prototype.bark = function () { return `${this.name} says: Gâu!`; };
const rex = new Dog("Rex");
console.log(rex.bark()); // "Rex says: Gâu!"
