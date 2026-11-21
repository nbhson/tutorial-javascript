class Course {
  static all = [];
  static count() { return Course.all.length; }
  
  constructor(name, price) {
    this.name = name;
    this.price = price;
    Course.all.push(this);
  }
}

new Course("HTML", 0);
new Course("CSS", 0);
new Course("JS", 100);
console.log(Course.count()); // 3
console.log(Course.all[0].name); // "HTML"
