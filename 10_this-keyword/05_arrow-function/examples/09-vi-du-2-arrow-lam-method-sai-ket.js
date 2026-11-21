const user = {
  name: "Alice",
  // ❌ WRONG: arrow method
  getName: () => this.name,
};
user.getName(); // undefined — this không phải user
