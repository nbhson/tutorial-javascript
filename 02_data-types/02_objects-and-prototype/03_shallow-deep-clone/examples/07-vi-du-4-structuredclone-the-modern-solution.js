const obj = {
  name: "Sơn",
  address: { city: "SG", geo: { lat: 10.7, lng: 106.6 } },
  scores: [90, 85, 92],
  birthday: new Date("2000-01-01"),
  tags: new Set(["js", "web"]),
  metadata: new Map([["version", 1]]),
  data: new Uint8Array([1, 2, 3]),
};

const deep = structuredClone(obj);

// Modify everything in copy — original unaffected
deep.address.city = "HN";
deep.scores.push(88);
deep.birthday.setFullYear(2025);
deep.tags.add("deep");

console.log(obj.address.city);       // "SG" ✓
console.log(obj.scores.length);      // 3 ✓
console.log(obj.birthday.getFullYear()); // 2000 ✓
console.log(obj.tags.has("deep"));   // false ✓
console.log(deep.birthday instanceof Date);  // true ✓ — Date preserved!

// Circular reference — structuredClone handles, JSON doesn't!
const circular = { name: "test" };
circular.self = circular;
// JSON.stringify(circular); // ❌ TypeError: Converting circular structure to JSON
const circularCopy = structuredClone(circular); // ✅ works
console.log(circularCopy.self === circularCopy); // false — proper deep copy
