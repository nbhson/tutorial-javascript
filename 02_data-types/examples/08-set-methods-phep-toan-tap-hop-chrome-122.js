const a = new Set([1, 2, 3]);
const b = new Set([3, 4, 5]);

a.union(b);            // Set {1, 2, 3, 4, 5}
a.intersection(b);      // Set {3}
a.difference(b);        // Set {1, 2}
a.symmetricDifference(b); // Set {1, 2, 4, 5}
a.isSubsetOf(b);        // false
a.isSupersetOf(b);      // false
a.isDisjointFrom(b);    // false
