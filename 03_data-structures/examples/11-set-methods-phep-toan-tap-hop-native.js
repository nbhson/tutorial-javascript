const a = new Set([1, 2, 3, 4]);
const b = new Set([3, 4, 5, 6]);

// ❌ Trước: viết tay
const intersectOld = new Set([...a].filter(x => b.has(x))); // {3, 4}

// ✅ ES2025: 7 method chuẩn toán học trên Set.prototype
console.log(a.union(b));                  // Set {1, 2, 3, 4, 5, 6}  (A ∪ B)
console.log(a.intersection(b));           // Set {3, 4}              (A ∩ B)
console.log(a.difference(b));             // Set {1, 2}              (A \ B)
console.log(a.symmetricDifference(b));    // Set {1, 2, 5, 6}        (A △ B)
console.log(a.isSubsetOf(b));             // false                   (A ⊆ B?)
console.log(a.isSupersetOf(b));           // false                   (A ⊇ B)
console.log(a.isDisjointFrom(new Set([9, 10]))); // true             (rời nhau)
