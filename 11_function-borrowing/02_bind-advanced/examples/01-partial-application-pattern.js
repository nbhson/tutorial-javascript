// Hàm tổng quát
function calculate(operator, a, b) { ... }

// Tạo hàm chuyên biệt bằng bind
const add = calculate.bind(null, "add");
const multiply = calculate.bind(null, "multiply");

// Gọi với đối số còn thiếu
add(5, 3);   // calculate("add", 5, 3)
multiply(5, 3); // calculate("multiply", 5, 3)
