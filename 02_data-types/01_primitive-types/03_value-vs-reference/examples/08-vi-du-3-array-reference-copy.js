const arr = [1, 2, 3];
const arr2 = arr;        // reference copy
arr2.push(4);
console.log(arr);        // [1, 2, 3, 4] — arr cũng đổi!

// Copy array an toàn
const arrCopy = [...arr];    // shallow copy
arrCopy.push(5);
console.log(arr);            // [1, 2, 3, 4] — arr gốc không đổi

const arrCopy2 = arr.slice(); // shallow copy cách 2
const arrCopy3 = arr.concat(); // shallow copy cách 3
