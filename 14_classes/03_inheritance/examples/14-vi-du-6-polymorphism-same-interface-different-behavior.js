class Shape {
  area() { throw new Error("Must implement area()"); }
  perimeter() { throw new Error("Must implement perimeter()"); }
}

class Circle extends Shape {
  constructor(radius) {
    super();
    this.radius = radius;
  }
  area() { return Math.PI * this.radius ** 2; }
  perimeter() { return 2 * Math.PI * this.radius; }
}

class Rectangle extends Shape {
  constructor(width, height) {
    super();
    this.width = width;
    this.height = height;
  }
  area() { return this.width * this.height; }
  perimeter() { return 2 * (this.width + this.height); }
}

const shapes = [new Circle(5), new Rectangle(4, 6)];
shapes.forEach(s => {
  console.log(`Area: ${s.area().toFixed(2)}, Perimeter: ${s.perimeter().toFixed(2)}`);
});
// Area: 78.54, Perimeter: 31.42 (Circle)
// Area: 24.00, Perimeter: 20.00 (Rectangle)
