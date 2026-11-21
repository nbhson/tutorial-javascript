class Rectangle {
  constructor(width, height) {
    this.width = width;
    this.height = height;
  }
  
  get area() {
    return this.width * this.height;
  }
  
  set scale(factor) {
    this.width *= factor;
    this.height *= factor;
  }
}

const rect = new Rectangle(10, 5);
console.log(rect.area); // 50
rect.scale = 2;
console.log(rect.area); // 200
