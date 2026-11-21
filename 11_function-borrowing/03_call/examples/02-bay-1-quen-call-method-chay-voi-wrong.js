const dog = { speak() { return `${this.name} speaks`; } };
const cat = { name: "Cat" };
dog.speak();      // "undefined speaks" (this = dog, dog.name undefined)
dog.speak.call(cat); // "Cat speaks" ✅
