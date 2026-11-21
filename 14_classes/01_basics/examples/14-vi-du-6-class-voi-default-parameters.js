class User {
  constructor(name, role = "user", active = true) {
    this.name = name;
    this.role = role;
    this.active = active;
  }
  
  isAdmin() {
    return this.role === "admin";
  }
}

const admin = new User("SuperUser", "admin");
const normal = new User("RegularUser"); // role = "user", active = true
console.log(admin.isAdmin()); // true
console.log(normal.isAdmin()); // false
console.log(normal.active); // true
