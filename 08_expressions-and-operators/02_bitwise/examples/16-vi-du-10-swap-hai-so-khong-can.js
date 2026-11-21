let a = 5, b = 3;

// Swap bằng XOR — cổ điển nhưng hiếm dùng trong practice
a ^= b;
b ^= a;
a ^= b;
console.log(a, b); // 3 5

// Cách hiện đại và đọc easier
[a, b] = [b, a];
console.log(a, b); // 3 5
