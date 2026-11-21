const c = new Course("JS", 100); // ❌ ReferenceError: Cannot access 'Course' before initialization
class Course { constructor(name, price) { this.name = name; } }
// Fix: khai báo class trước khi dùng
