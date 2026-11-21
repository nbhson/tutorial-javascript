function greet(greeting, name, suffix) {
  return `${greeting} ${name}${suffix}`;
}

// Chốt suffix = "!", greeting = "Hello "
const sayHello = greet.bind(null, "Hello ", null, "!");
// Vẫn cần name khi gọi
// ❌ bind đã chốt 2 đối số đầu, còn lại 1
// Đúng hơn:
const partialHello = greet.bind(null, "Hello ");
console.log(partialHello("An", "!")); // "Hello An!"
