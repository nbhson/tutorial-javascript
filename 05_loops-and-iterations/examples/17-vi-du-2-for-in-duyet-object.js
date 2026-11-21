const user = { name: "Sơn", age: 18 };
for (const key in user) {
  // key là "name", sau đó là "age"
  console.log(`${key}: ${user[key]}`);
  // name: Sơn
  // age: 18
}
