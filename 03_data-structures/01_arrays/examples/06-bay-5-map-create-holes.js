const arr = [1, 2, 3];
const result = arr.map((v, i) => i === 1 ? undefined : v * 2);
// [2, undefined, 6] — có element tại index 1
const holey = arr.map((v, i) => i === 1 ? undefined : v * 2);
holey[1]; // undefined — nhưng vẫn là element, không phải hole
