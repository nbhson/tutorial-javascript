const now = new Date();
console.log(now.toISOString());   // "2025-08-30T07:00:00.000Z" — UTC
console.log(now.getTime());       // 1756537200000 — ms từ epoch
console.log(Date.now());          // gần bằng getTime(), không allocate

// Các thành phần local
console.log(now.getFullYear());   // 2025
console.log(now.getMonth() + 1);  // 8  — nhớ +1 vì month 0-indexed!
console.log(now.getDate());       // 30
console.log(now.getDay());        // 0-6 (0 = Chủ nhật)
console.log(now.getHours(), now.getMinutes()); // 14, 0
