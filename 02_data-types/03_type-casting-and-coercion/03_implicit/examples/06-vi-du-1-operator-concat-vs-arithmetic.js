// Có string → concat, không có → arithmetic
console.log("5" + 3);     // "53"  — concat
console.log(5 + "3");     // "53"  — concat
console.log("5" - 3);     // 2     — arithmetic
console.log("5" * 2);     // 10    — arithmetic
console.log("5" / 1);     // 5     — arithmetic

// Left-to-right associativity matters
console.log(1 + 2 + "3"); // "33"  — (1+2)="3", then "3"+"3"="33"
console.log("1" + 2 + 3); // "123" — "1"+2="12", "12"+3="123"
console.log(true + true); // 2     — both coerced to number: 1+1=2
console.log("a" + true);  // "atrue" — string concat
