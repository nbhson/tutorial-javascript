// Cú pháp — ... phải đứng cuối
function fn(first, second, ...rest) {
  // rest là mảng thật
}

// Không có named params — chỉ rest
function sum(...nums) {
  return nums.reduce((a, b) => a + b, 0);
}

// Kết hợp default + rest
function log(level = "info", ...messages) {
  console.log(`[${level}]`, ...messages);
}
