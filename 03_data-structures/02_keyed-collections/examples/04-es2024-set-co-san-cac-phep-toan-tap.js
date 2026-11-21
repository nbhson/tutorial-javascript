const a = new Set([1, 2, 3]);
const b = new Set([2, 3, 4]);

a.union(b);                 // Set {1,2,3,4}
a.intersection(b);          // Set {2,3}
a.difference(b);            // Set {1}
a.symmetricDifference(b);   // Set {1,4}
a.isSubsetOf(b);            // false
a.isDisjointFrom(b);        // false
