const apiData = '{"users":[{"name":"Sơn"},{"name":"Nam"}]}';
const parsed = JSON.parse(apiData);
console.log(parsed.users[0].name); // "Sơn"

const user = { name: "Sơn", age: 23, active: true };
console.log(JSON.stringify(user));
// '{"name":"Sơn","age":23,"active":true}'

console.log(JSON.stringify(user, null, 2));
// {
//   "name": "Sơn",
//   "age": 23,
//   "active": true
// }
