// ✅ Đúng — bọc object trong ()
const createUser = (name, age) => ({ name, age });
console.log(createUser("Sơn", 18)); // { name: "Sơn", age: 18 }

// ❌ Sai — không bọc ()
// const createUser = (name, age) => { name, age }; // SyntaxError
