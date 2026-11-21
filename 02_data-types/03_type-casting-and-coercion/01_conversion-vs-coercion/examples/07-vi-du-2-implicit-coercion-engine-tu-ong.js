// + operator: có string → concat, không có → add
console.log("5" + 3);         // "53" — string wins (concat)
console.log(5 + "3");         // "53" — same, concat
console.log("5" - 3);         // 2    — subtraction always coerces to number
console.log("5" * 2);         // 10   — multiplication always coerces to number
console.log(true + 1);        // 2    — true coerced to 1 (number context)
console.log(false - 1);       // -1   — false coerced to 0

// == operator: coerces both sides
console.log("5" == 5);        // true  — "5" coerced to 5
console.log(null == undefined); // true — special rule in spec
console.log(0 == false);      // true  — 0 == false (both become 0)
console.log("" == 0);         // true  — "" → 0
