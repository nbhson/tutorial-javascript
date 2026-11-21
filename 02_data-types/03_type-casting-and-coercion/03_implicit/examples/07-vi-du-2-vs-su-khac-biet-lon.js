console.log("5" == 5);    // true  — == coerces "5" → 5, then compares
console.log("5" === 5);   // false — === no coercion, different types

console.log(0 == false);  // true  — 0 coerced same as false
console.log(0 === false); // false — number vs boolean

console.log("" == 0);     // true  — "" → 0
console.log("" === 0);    // false — string vs number

console.log(null == undefined); // true  — special rule in spec
console.log(null === undefined); // false — different types

console.log(NaN == NaN);  // false — NaN never equals anything
console.log(NaN === NaN); // false
console.log(Object.is(NaN, NaN)); // true — the ONLY way to detect NaN equality
