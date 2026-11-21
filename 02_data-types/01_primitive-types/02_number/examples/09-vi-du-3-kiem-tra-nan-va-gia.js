console.log(typeof NaN);         // "number"
console.log(NaN === NaN);        // false
console.log(Number.isNaN(NaN));  // true — đúng cách kiểm tra

console.log(isNaN('hello'));     // true — global isNaN ép kiểu (dễ gây nhầm)
console.log(Number.isNaN('hello')); // false — strict, không ép kiểu

console.log(isFinite(Infinity));      // false
console.log(Number.isFinite(42));     // true
console.log(Number.isFinite('42'));   // false — string không phải number

console.log(Object.is(0, -0));       // false — 0 và -0 khác nhau bitwise
console.log(0 === -0);               // true — === không phân biệt 0/-0
