Object.is({a: 1}, {a: 1})  // false — khác reference
Object.is([1,2], [1,2])   // false — khác reference
// Dùng deep equality library (lodash isEqual) cho structural comparison
