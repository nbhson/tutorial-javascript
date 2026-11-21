class Product {
  constructor(name, price = 0, category = "general") {
    this.name = name;
    this.price = price;
    this.category = category;
  }
}

const p1 = new Product("Laptop");           // price=0, category="general"
const p2 = new Product("Phone", 500);       // category="general"
const p3 = new Product("Book", 10, "education");
