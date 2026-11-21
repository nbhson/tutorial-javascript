const arr = [1, NaN, 3];
console.log(arr.indexOf(NaN)); // -1 (SameValueZero fails for NaN)
console.log(arr.findIndex(x => Object.is(x, NaN))); // 1 (đúng)
