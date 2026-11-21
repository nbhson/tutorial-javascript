console.log(10n + 5n);  // 15n
console.log(10n - 3n);  // 7n
console.log(10n * 2n);  // 20n
console.log(10n / 3n);  // 3n  ← luôn nguyên, cắt thập phân!
console.log(10n % 3n);  // 1n
console.log(2n ** 10n); // 1024n

// Mixed operations throw TypeError
10n + 1;  // TypeError: Cannot mix BigInt and other types
