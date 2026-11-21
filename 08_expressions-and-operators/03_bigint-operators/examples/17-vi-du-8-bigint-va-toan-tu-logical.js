// BigInt có truthy/falsy như Number
console.log(0n ? "truthy" : "falsy");    // "falsy"
console.log(5n ? "truthy" : "falsy");    // "truthy"
console.log(-3n ? "truthy" : "falsy");   // "truthy"

// && và || hoạt động với BigInt
console.log(5n && 3n);   // 3n — left truthy → return right
console.log(0n && 3n);   // 0n — left falsy → return left
console.log(5n || 3n);   // 5n — left truthy → return left
console.log(0n || 3n);   // 3n — left falsy → return right

// ! ép BigInt thành boolean
console.log(!0n);        // true
console.log(!5n);        // false
