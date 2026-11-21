function Person(firstName) {
  this.firstName = firstName;
}

// Method trên prototype — dùng chung cho mọi instance
Person.prototype.who = function () {
  return `Tôi là ${this.firstName}`;
};

const p1 = new Person("Nam");
const p2 = new Person("Hoa");

console.log(p1.who());                // "Tôi là Nam"
console.log(p1.who === p2.who);       // true — cùng function object!

// Kiểm tra prototype chain
console.log(Object.getPrototypeOf(p1) === Person.prototype); // true
console.log(p1 instanceof Person);                            // true
