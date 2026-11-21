function findNaNIndex(arr) {
  return arr.findIndex(val => val !== val); // NaN !== NaN là true
}

// Hoặc dùng Object.is
function findNaNIndexV2(arr) {
  return arr.findIndex(val => Object.is(val, NaN));
}

const data = [1, 2, NaN, 4, NaN];
console.log(findNaNIndex(data));  // 2
console.log(findNaNIndexV2(data)); // 2
