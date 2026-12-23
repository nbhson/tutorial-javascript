// ❌ Arrow không phải constructor
const Person = (name, age) => {
  this.name = name;
  this.age = age;
};
new Person("Sơn", 18); // TypeError: Person is not a constructor

// ✅ Dùng function declaration làm constructor
function Person(name, age) {
  this.name = name;
  this.age = age;
}
const son = new Person("Sơn", 18);
console.log(son.name); // "Sơn"
