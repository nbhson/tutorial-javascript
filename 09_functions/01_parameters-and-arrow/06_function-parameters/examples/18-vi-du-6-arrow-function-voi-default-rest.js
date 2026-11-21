const add = (a = 0, b = 0) => a + b;
console.log(add());       // 0
console.log(add(5));      // 5
console.log(add(2, 3));   // 5

const join = (sep = "-", ...parts) => parts.join(sep);
console.log(join("a", "b", "c"));       // "a-b-c"
console.log(join("/", "home", "user")); // "home/user"
