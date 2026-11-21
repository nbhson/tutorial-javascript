const ON  = 1;
const OFF = 0;

// XOR với 1 để toggle
console.log(ON  ^ 1); // 0 (toggle từ ON → OFF)
console.log(OFF ^ 1); // 1 (toggle từ OFF → ON)

// Toggle flag mà không cần if
let flag = 0;
flag ^= 1; // flag = 1
flag ^= 1; // flag = 0
flag ^= 1; // flag = 1
console.log(flag); // 1
