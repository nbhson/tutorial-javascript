const s1 = Symbol("id");
const s2 = Symbol("id");
console.log(s1 === s2);        // false — MỖI symbol là duy nhất!
console.log(s1.description);   // "id"
console.log(s2.description);   // "id" — cùng description nhưng khác symbol

// Symbol khác nhau hoàn toàn, ngay cả cùng description
console.log(Symbol("a") === Symbol("a")); // false
console.log(Symbol() === Symbol());        // false
