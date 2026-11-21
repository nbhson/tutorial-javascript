console.log("" == 0);       // true  — "" → 0, 0 === 0
console.log("" === 0);      // false
console.log("0" == false);  // true  — "0"→0, false→0
console.log("0" === false); // false
console.log([] == false);   // true  — []→""→0, false→0
console.log([] === false);  // false
console.log([1] == 1);      // true  — [1]→"1"→1
console.log([1] === 1);     // false
