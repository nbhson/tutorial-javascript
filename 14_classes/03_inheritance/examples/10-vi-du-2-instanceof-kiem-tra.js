console.log(dog instanceof Dog);        // true
console.log(dog instanceof Animal);     // true (qua prototype chain)
console.log(Dog.prototype instanceof Animal); // true
console.log(dog instanceof Object);     // true (Object.prototype ở cuối chain)
