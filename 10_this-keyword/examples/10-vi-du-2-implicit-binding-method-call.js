const car = {
  brand: "Tesla",
  drive() {
    return `Driving a ${this.brand}`;  // this = car
  },
  nested: {
    brand: "BMW",
    drive() {
      return this.brand;  // this = nested, NOT car
    }
  }
};
car.drive();           // "Driving a Tesla"
car.nested.drive();    // "BMW" — this là object trước dấu chấm cuối
