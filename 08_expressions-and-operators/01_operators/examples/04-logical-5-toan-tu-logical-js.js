// Short-circuit AND: nếu trái falsy → trả trái, không evaluate phải
console.log(0 && 42);   // 0
console.log(5 && 42);   // 42

// Short-circuit OR: nếu trái truthy → trả trái, không evaluate phải
console.log(0 || 42);   // 42
console.log(5 || 42);   // 5

// NOT
console.log(!true);     // false
console.log(!0);        // true
console.log(!"");       // true
