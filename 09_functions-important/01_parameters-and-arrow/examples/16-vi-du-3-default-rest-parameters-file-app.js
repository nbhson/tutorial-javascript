function greet(name, age = 18, ...rest) {
  console.log(name, age, rest);
}
greet("A", 20, "x", "y"); // A 20 ["x", "y"]
greet();                  // undefined 18 []
greet("B", null);         // B null [] ← null KHÔNG trigger default!
