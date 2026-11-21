class Shape {
  constructor(color) {
    if (new.target === Shape) {
      throw new Error("Cannot instantiate Abstract class");
    }
    this.color = color;
  }
  area() {
    throw new Error("Method 'area()' must be implemented");
  }
}

class Circle extends Shape {
  constructor(color, radius) {
    super(color);
    this.radius = radius;
  }
  area() {
    return Math.PI * this.radius ** 2;
  }
}
