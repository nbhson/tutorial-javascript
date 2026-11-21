class User {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  greet() {
    return `Hi, I'm ${this.name}`;
  }
}

class Admin extends User {
  constructor(name, age, role) {
    super(name, age);   // khởi tạo User trước
    this.role = role;   // sau đó mới dùng this
  }
  administer() {
    return `${this.name} (admin: ${this.role}) is managing`;
  }
}

const u = new User("An", 20);
console.log(u);               // User { name: "An", age: 20 }
console.log(u.greet());       // "Hi, I'm An"

const a = new Admin("B", 25, "superadmin");
console.log(a);               // Admin { name: "B", age: 25, role: "superadmin" }
console.log(a.greet());       // "Hi, I'm B" (inherited)
console.log(a.administer());  // "B (admin: superadmin) is managing"
