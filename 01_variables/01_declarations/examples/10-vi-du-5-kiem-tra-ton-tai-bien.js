// typeof an toàn với undeclared variable — không gây ReferenceError
console.log(typeof stillUndeclared);  // "undefined"
console.log(typeof stillUndeclared !== "undefined"); // false

// So sánh với truy cập trực tiếp — sẽ lỗi
// console.log(stillUndeclared);      // ❌ ReferenceError

// Pattern phổ biến: kiểm tra trước khi dùng
if (typeof myConfig !== "undefined") {
  console.log(myConfig.theme);
} else {
  console.log("Không có config, dùng default");
}
