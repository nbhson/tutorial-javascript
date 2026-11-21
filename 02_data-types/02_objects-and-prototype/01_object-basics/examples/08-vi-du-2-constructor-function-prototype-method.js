function Product(name, price, category) {
  this.name = name;
  this.price = price;
  this.category = category;
}

// Method trên prototype — dùng chung cho mọi instance
Product.prototype.getFormattedPrice = function () {
  return `${this.name}: ${this.price.toLocaleString("vi-VN")}đ`;
};

Product.prototype.applyDiscount = function (percent) {
  return this.price * (1 - percent / 100);
};

const laptop = new Product("MacBook Pro", 45000000, "Electronics");
const phone = new Product("iPhone 15", 25000000, "Electronics");

console.log(laptop.getFormattedPrice()); // "MacBook Pro: 45.000.000đ"
console.log(laptop.applyDiscount(10));    // 40500000
console.log(laptop.getFormattedPrice === phone.getFormattedPrice); // true — same function!
