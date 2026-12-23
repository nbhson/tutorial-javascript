const [a] = [1, 2, 3].map(n => n * 2);
console.log(a); // 2

const doubled = [1, 2, 3].map(n => n * 2);
console.log(doubled); // [2, 4, 6]

// Implicit return object — cần ()
const createUser = name => ({ name, id: Date.now() });
console.log(createUser("Sơn")); // { name: "Sơn", id: ... }
