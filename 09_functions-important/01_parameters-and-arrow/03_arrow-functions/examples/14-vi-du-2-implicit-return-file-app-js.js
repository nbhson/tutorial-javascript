// Có thân {} — cần return
const func1 = (a, b) => { return a + b; };

// Thân 1 biểu thức — implicit return
const func2 = (a, b) => a + b;        // tự return
const func3 = (a, b) => ({ a, b });   // return object cần ()

console.log(func2(2, 3));    // 5
console.log(func3(2, 3));    // { a: 2, b: 3 }

// Single param — () optional
const log = msg => console.log(msg);
log("arrow with one param");

// No param — () required
const now = () => new Date();
console.log(now()); // Date {...}
