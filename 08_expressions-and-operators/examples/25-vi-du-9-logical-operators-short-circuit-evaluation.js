// && — short-circuit: nếu trái falsy thì trả trái
console.log(0 && 42);   // 0 (không evaluate phải)
console.log(5 && 42);   // 42 (trái truthy → trả phải)

// || — short-circuit: nếu trái truthy thì trả trái
console.log(0 || 42);   // 42 (trái falsy → evaluate phải)
console.log(5 || 42);   // 5 (trái truthy → trả trái)

// Giá trị mặc định với ||
const name = userInput || "Ẩn danh";
// ES2020: const name = userInput ?? "Ẩn danh"; // chỉ xét null/undefined
