// Đồng bộ: mỗi dòng phải xong mới đến dòng sau
const name = "Miriam";
const greeting = `Hello, my name is ${name}!`;
console.log(greeting); // Hello, my name is Miriam!

const sum = 0;
for (let i = 0; i < 1000000; i++) {
  sum += i; // tính toán đồng bộ, có thể chậm
}
console.log("Sum:", sum); // chỉ chạy sau loop
// Tổng thứ tự: greeting → Sum (dễ dự đoán)
