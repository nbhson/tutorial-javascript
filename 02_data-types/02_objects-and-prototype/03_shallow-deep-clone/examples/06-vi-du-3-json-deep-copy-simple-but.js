const data = {
  name: "Sơn",
  address: { city: "SG" },
  scores: [90, 85],
  created: new Date(),     // Date!
  score: NaN,              // NaN!
  callback: function() {}, // Function!
  temp: undefined,         // Undefined!
};

const jsonCopy = JSON.parse(JSON.stringify(data));

console.log(jsonCopy.address.city); // "SG" — nested deep copied ✓
console.log(jsonCopy.created);      // "2025-..." — Date becomes STRING ❌
console.log(jsonCopy.score);        // null — NaN becomes null ❌
console.log(jsonCopy.callback);     // undefined — function lost ❌
console.log(jsonCopy.temp);         // undefined — property removed from object ❌
