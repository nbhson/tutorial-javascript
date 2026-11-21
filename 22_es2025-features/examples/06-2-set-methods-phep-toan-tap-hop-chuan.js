const frontend = new Set(['js', 'css', 'html', 'react']);
const backend  = new Set(['js', 'node', 'sql', 'react']);

console.log(frontend.union(backend));
// Set {'js', 'css', 'html', 'react', 'node', 'sql'}

console.log(frontend.intersection(backend)); // Set {'js', 'react'}
console.log(frontend.difference(backend));   // Set {'css', 'html'}
console.log(frontend.symmetricDifference(backend)); // Set {'css', 'html', 'node', 'sql'}

console.log(frontend.isSubsetOf(backend));      // false
console.log(new Set(['js']).isSupersetOf(new Set(['js', 'react']))); // false
console.log(new Set(['html']).isDisjointFrom(new Set(['node'])));    // true
