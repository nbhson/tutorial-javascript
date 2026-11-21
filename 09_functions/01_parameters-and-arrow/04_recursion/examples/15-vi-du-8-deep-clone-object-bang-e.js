function deepClone(obj) {
  if (obj === null || typeof obj !== "object") return obj; // base case: primitive
  if (Array.isArray(obj)) return obj.map(deepClone);        // array case
  const cloned = {};
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      cloned[key] = deepClone(obj[key]); // recursive for nested objects
    }
  }
  return cloned;
}

const original = { a: 1, b: { c: 2, d: [3, 4] } };
const copy = deepClone(original);
copy.b.c = 99;
console.log(original.b.c); // 2 — không bị ảnh hưởng (deep clone successful)
