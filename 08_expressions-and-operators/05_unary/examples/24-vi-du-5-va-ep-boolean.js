console.log(!0);     // true   — 0 là falsy
console.log(!5);     // false  — 5 là truthy
console.log(!"");    // true   — "" là falsy
console.log(!"hi");  // false  — "hi" là truthy

console.log(!!0);    // false
console.log(!!5);    // true
console.log(!!"");   // false
console.log(!!null); // false
console.log(!!undefined); // false
console.log(!!{});   // true   — object luôn truthy
console.log(!![]);   // true   — array luôn truthy
