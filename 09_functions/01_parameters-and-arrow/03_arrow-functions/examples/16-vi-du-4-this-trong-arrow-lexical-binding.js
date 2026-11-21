// Arrow giữ this của nơi định nghĩa
const course = {
  name: "JS Basic",
  getName() {
    // setTimeout với arrow — this giữ của getName (=== course)
    setTimeout(() => console.log(this.name), 0); // "JS Basic"
  },
  // ❌ Arrow property — this === outer scope (window/Module)
  // badName: () => console.log(this.name) // undefined
};
course.getName();

// So sánh với regular function mất this
const course2 = {
  name: "JS Basic",
  getNameRegular() {
    setTimeout(function() {
      console.log(this.name); // undefined — this === window
    }, 0);
  }
};
course2.getNameRegular();
