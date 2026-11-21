function greet(name, age = 18) {
  console.log(name, age);
}
greet("A");      // A 18 — age dùng mặc định
greet("A", undefined); // A 18 — undefined trigger default
greet("A", null);      // A null — null KHÔNG trigger default!
greet("A", 0);         // A 0 — 0 KHÔNG trigger default!
