const a = Symbol("foo");
const b = Symbol("foo");
console.log(a.description); // "foo"
console.log(b.description); // "foo"
console.log(a === b);       // false — cùng description nhưng khác symbol
