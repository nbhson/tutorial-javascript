const original = {
  name: "Sơn",
  address: { city: "SG", district: "Q1" },
  scores: [90, 85, 92]
};

// Shallow copy — chỉ copy tầng đầu
const shallow = { ...original };
shallow.name = "Nam";
shallow.address.city = "HN";   // ❌ address shared!
console.log(original.address.city); // "HN" — gốc bị đổi!

// Deep copy — structuredClone (ES2022)
const deep = structuredClone(original);
deep.address.city = "DN";
console.log(original.address.city); // "SG" — gốc không đổi ✓

// Deep copy — JSON (cẩn thận với Date, NaN, undefined)
const jsonCopy = JSON.parse(JSON.stringify(original));
jsonCopy.address.city = "CT";
console.log(original.address.city); // "SG" — cũng OK nhưng mất Date/undefined/function
