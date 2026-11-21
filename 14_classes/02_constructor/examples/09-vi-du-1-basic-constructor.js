class User {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
}

const u = new User("An", 20);
console.log(u); // User { name: "An", age: 20 }
console.log(u.name); // "An"
console.log(u.age); // 20
