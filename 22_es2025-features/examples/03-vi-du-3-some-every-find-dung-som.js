function* counter() { let i = 1; while (true) yield i; }

const hasBig = counter().some(n => n > 3);
console.log(hasBig); // true — dừng ngay khi gặp 4

const firstBig = counter().find(n => n > 3);
console.log(firstBig); // 4

const allPositive = [1, 2, 3].values().every(n => n > 0);
console.log(allPositive); // true
