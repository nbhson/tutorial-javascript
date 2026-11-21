function describe() {
  return `Tên: ${this.name}, Giá: ${this.price} VNĐ`;
}

const course1 = { name: "HTML", price: 0 };
const course2 = { name: "React", price: 500000 };

course1.describe = describe;
course2.describe = describe;

console.log(course1.describe()); // "Tên: HTML, Giá: 0 VNĐ"
console.log(course2.describe()); // "Tên: React, Giá: 500000 VNĐ"
