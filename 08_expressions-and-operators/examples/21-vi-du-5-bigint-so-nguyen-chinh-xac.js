console.log(10n + 5n, 10n * 2n, 10n / 3n, 10n % 3n, 2n ** 10n);
// 15n 20n 3n 1n 1024n

// Số lớn hơn giới hạn an toàn của Number
console.log(9007199254740991n + 1n); // 9007199254740992n (chính xác)
