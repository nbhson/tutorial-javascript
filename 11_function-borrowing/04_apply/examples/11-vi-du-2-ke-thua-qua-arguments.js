function Animal(name, weight) {
  this.name = name;
  this.weight = weight;
}

function Parrot() {
  Animal.apply(this, arguments); // rải toàn bộ arguments
  this.speak = function () { console.log("Nhà có khách"); };
}

new Parrot("Vẹt", 300).speak(); // Nhà có khách
const p = new Parrot("Vẹt", 300);
console.log(p.name); // "Vẹt"
console.log(p.weight); // 300
