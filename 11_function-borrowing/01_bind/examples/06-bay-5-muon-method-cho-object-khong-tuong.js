const dog = { bark() { return "Gâu!"; } };
const cat = { meow() { return "Meo!"; } };
dog.bark.call(cat); // "Gâu!" — cat nhận bark nhưng không có meow logic
