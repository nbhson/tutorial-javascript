const course = {
  name: "JS Basic",
  // ✅ Function method — this === course
  getName() {
    setTimeout(() => console.log(this.name), 0); // "JS Basic"
  },
  // ❌ Arrow method — this === outer scope (window/Module)
  // getName: () => { setTimeout(() => console.log(this.name), 0); }
};
course.getName();
