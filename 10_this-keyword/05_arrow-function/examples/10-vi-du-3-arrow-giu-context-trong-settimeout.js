const person = {
  name: "Bob",
  greet() {
    // Arrow kế thừa this từ greet() — tức person
    setTimeout(() => {
      console.log(`Hello, I'm ${this.name}`); // "Hello, I'm Bob"
    }, 1000);
  }
};
person.greet();
