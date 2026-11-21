const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

// Cách cổ điển (pre-ES6)
Array.prototype.push.apply(arr1, arr2);
console.log(arr1); // [1, 2, 3, 4, 5, 6]

// Cách hiện đại (spread)
const arr3 = [...arr1, ...arr2];
console.log(arr3); // [1, 2, 3, 4, 5, 6]
