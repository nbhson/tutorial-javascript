class CustomCollection {
  constructor(items) {
    this.items = items;
  }
  // Tùy biến Object.prototype.toString
  get [Symbol.toStringTag]() {
    return "CustomCollection";
  }
}

const col = new CustomCollection([1, 2, 3]);
console.log(Object.prototype.toString.call(col));
// "[object CustomCollection]" — thay vì "[object Object]"

// Ứng dụng: library có thể tự định danh type
console.log(col + ""); // "[object CustomCollection]"
