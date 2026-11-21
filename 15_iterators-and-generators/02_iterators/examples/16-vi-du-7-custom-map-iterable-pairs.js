const myMap = new Map([['a', 1], ['b', 2], ['c', 3]]);

// Map đã iterable theo [key, value] pairs
for (const [k, v] of myMap) {
  console.log(k, v); // a 1, b 2, c 3
}

// Chuyển sang object
const obj = Object.fromEntries(myMap); // { a: 1, b: 2, c: 3 }
