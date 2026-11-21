console.log(NaN === NaN);        // false ← đặc biệt!
console.log(Number.isNaN(NaN));  // true  — cách đúng để check NaN
console.log(isNaN("abc"));       // true  — isNaN ép kiểu ngầm: "abc"→NaN
console.log(Number.isNaN("abc"));// false — Number.isNaN không ép kiểu

//NaN trong arithmetic
console.log(5 / "abc");    // NaN
console.log(5 - "abc");    // NaN
console.log("abc" * 2);    // NaN
