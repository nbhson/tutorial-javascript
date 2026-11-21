class Product {
  constructor(name, price) {
    if (typeof name !== "string" || name.trim() === "") {
      throw new Error("Name must be a non-empty string");
    }
    if (typeof price !== "number" || price < 0) {
      throw new Error("Price must be a non-negative number");
    }
    this.name = name;
    this.price = price;
  }
}

try {
  const p = new Product("", -10);
} catch (err) {
  console.error(err.message); // "Name must be a non-empty string"
}
