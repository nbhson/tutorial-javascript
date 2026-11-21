class Vehicle {
  constructor(brand) {
    this.brand = brand;
    this.wheels = 4;
  }
}

class Car extends Vehicle {
  constructor(brand, doors) {
    super(brand);           // kế thừa brand, wheels
    this.doors = doors;     // thêm property riêng
  }
  describe() {
    return `${this.brand} car with ${this.doors} doors`;
  }
}

const myCar = new Car("Tesla", 4);
console.log(myCar.describe()); // "Tesla car with 4 doors"
console.log(myCar.wheels);     // 4 (from Vehicle)
