function greet(greeting, name, suffix) {
  return `${greeting}, ${name}${suffix}`;
}

const hello Vietnamese = greet.bind(null, "Xin chào", "Minh");
console.log(helloVietnamese("!")); // "Xin chào, Minh!"
console.log(helloVietnamese("?")); // "Xin chào, Minh?"
