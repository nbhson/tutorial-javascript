function Animal(name, weight) {
  this.name = name;
  this.weight = weight;
}

function Chicken(name, weight, legs) {
  Animal.call(this, name, weight); // kế thừa name, weight từ Animal
  this.legs = legs;
}

const son = new Chicken("Sơn", 53, 2);
console.log(son); // Chicken { name: "Sơn", weight: 53, legs: 2 }
