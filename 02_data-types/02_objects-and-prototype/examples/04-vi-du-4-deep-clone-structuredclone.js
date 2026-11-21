const original = {
  name: "Sơn",
  address: { city: "SG", district: "Q1" },
  scores: [90, 85, 92],
  birthday: new Date("2000-01-01"),
};

// Shallow copy — nested object vẫn shared
const shallow = { ...original };
shallow.address.city = "HN";
console.log(original.address.city);   // "HN" — GỐC BỊ ĐỔI! ❌

// Deep copy — hoàn toàn độc lập
const deep = structuredClone(original);
deep.address.city = "DN";
console.log(original.address.city);   // "SG" — gốc không đổi ✓
console.log(deep.birthday instanceof Date); // true — Date được giữ nguyên ✓
