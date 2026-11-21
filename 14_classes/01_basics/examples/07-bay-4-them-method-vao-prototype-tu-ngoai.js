class Course {
  constructor(name) { this.name = name; }
}
// Thêm method từ ngoài
Course.prototype.info = function() {
  return `Course: ${this.name}`;
};
const c = new Course("JS");
console.log(c.info()); // "Course: JS" — prototype accessible
