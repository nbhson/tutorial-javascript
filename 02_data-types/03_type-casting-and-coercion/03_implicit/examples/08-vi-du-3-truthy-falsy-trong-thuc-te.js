// Falsy values (8 total)
const falsyValues = [false, 0, -0, 0n, "", null, undefined, NaN];
for (const v of falsyValues) {
  console.log(`${String(v).padEnd(12)} → Boolean: ${Boolean(v)}`);
}
// false          → Boolean: false
// 0              → Boolean: false
// -0             → Boolean: false
// 0n             → Boolean: false
// ""             → Boolean: false
// null           → Boolean: false
// undefined      → Boolean: false
// NaN            → Boolean: false

// Truthy values — counter-intuitive ones
console.log(Boolean([]));     // true  — empty array is TRUTHY!
console.log(Boolean({}));     // true  — empty object is TRUTHY!
console.log(Boolean("0"));    // true  — string "0" is TRUTHY (not empty)!
console.log(Boolean(" "));    // true  — space string is TRUTHY
console.log(Boolean(function() {})); // true
