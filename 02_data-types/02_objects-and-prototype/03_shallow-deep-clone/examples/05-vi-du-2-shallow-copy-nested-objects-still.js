const original = {
  name: "Sơn",
  address: { city: "SG", district: "Q1" },
  scores: [90, 85, 92],
};

// Spread shallow copy
const shallow1 = { ...original };
// Object.assign shallow copy
const shallow2 = Object.assign({}, original);

// Change top-level property — no effect on original
shallow1.name = "Nam";
console.log(original.name);      // "Sơn" ✓ — top level independent

// Change nested property — SHARED reference!
shallow1.address.city = "HN";
console.log(original.address.city); // "HN" ❌ — GỐC BỊ ĐỔI!

// Shallow copy của array nested — also shared
const arrCopy = [...original.scores];
arrCopy.push(88);
console.log(original.scores.length); // 4 — original also changed!

// Solution: clone nested manually
const manualDeep = {
  ...original,
  address: { ...original.address },   // deep copy nested object
  scores: [...original.scores],        // deep copy nested array
};
