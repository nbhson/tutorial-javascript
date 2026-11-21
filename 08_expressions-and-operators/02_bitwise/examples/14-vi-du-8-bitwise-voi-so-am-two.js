// ~x = -(x + 1) — công thức two's complement
console.log(~5);   // -6  (-(5+1))
console.log(~(-6)); // 5   (-(−6+1) = 5)
console.log(~0);   // -1  (-(0+1))
console.log(~-1);  // 0   (-(−1+1) = 0)

// Ứng dụng: ~indexOf để check existence (cách cũ)
const list = ["a", "b", "c"];
console.log(~list.indexOf("b")); // -2 (truthy = tồn tại)
console.log(~list.indexOf("z")); //  0 (falsy = không tồn tại)
