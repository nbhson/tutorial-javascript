const obj = {
  firstName: "David",
  moreInfo: {
    age: 18,
    countries: { anGiang: true, hoChiMinh: true },
    birthday: new Date(),   // Date giữ nguyên là Date ✓
    love: NaN,              // NaN giữ nguyên ✓
    tags: ["a", "b"],       // Array deep copied ✓
    metadata: new Map([["key", "value"]]),  // Map deep copied ✓
  },
};

const objCopy = structuredClone(obj);
objCopy.moreInfo.age = 25;
objCopy.moreInfo.countries.hoChiMinh = false;

console.log(obj.moreInfo.age);            // 18 — gốc KHÔNG đổi ✓
console.log(objCopy.moreInfo.birthday instanceof Date); // true ✓
console.log(objCopy.moreInfo.love);       // NaN ✓ (không bị convert to null)
