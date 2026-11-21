const users = [{name: 'A', age: 25}, {name: 'B', age: 30}, {name: 'C', age: 22}];
const names = users
  .filter(u => u.age >= 25)
  .map(u => u.name.toUpperCase())
  .sort();
// ['A', 'B']
