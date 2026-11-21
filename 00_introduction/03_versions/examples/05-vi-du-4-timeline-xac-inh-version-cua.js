// Xác định method thuộc version nào
const methods = [
  ["forEach", "ES5 (2009)"],
  ["includes", "ES2016"],
  ["flat", "ES2019"],
  ["at", "ES2022"],
  ["toSorted", "ES2023"],
];

for (const [method, version] of methods) {
  const supported = method in Array.prototype;
  console.log(`${method.padEnd(12)} → ${supported ? "✅" : "❌"} (${version})`);
}
// forEach         → ✅ (ES5 (2009))
// includes        → ✅ (ES2016)
// flat            → ✅ (ES2019)
// at              → ✅ (ES2022)
// toSorted        → ✅ (ES2023)
