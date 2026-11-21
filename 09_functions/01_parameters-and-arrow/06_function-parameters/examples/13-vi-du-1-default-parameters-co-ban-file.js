// Nội dung app.js trong thư mục
function greet(name, age = 18, ...rest) {
  console.log({ name, age, rest });
}
greet("A", 20, "x", "y"); // { name: "A", age: 20, rest: ["x", "y"] }
greet();                  // { name: undefined, age: 18, rest: [] }
