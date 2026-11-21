const original = [1, 2, [3, 4]];
const clone = [...original];
clone[2][0] = 99;
console.log(original[2][0]); // 99 — nested vẫn shared!
