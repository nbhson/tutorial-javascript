const person = { name: 'Sơn', age: 25, city: 'Hà Nội' };

// Object.entries đã là iterable
for (const [key, value] of Object.entries(person)) {
  console.log(`${key}: ${value}`);
}
// name: Sơn
// age: 25
// city: Hà Nội
