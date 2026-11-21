const sốs = [1, 2, 3, 4, 5];

// map: biến đổi từng phần tử → mảng mới
const gấpĐôi = sốs.map((n) => n * 2);
console.log(gấpĐôi);                 // [2, 4, 6, 8, 10]

// filter: giữ lại phần tử thỏa điều kiện
const sốChẵn = sốs.filter((n) => n % 2 === 0);
console.log(sốChẵn);                 // [2, 4]

// reduce: tích lũy về một giá trị duy nhất
const tổng = sốs.reduce((t, n) => t + n, 0);
console.log(tổng);                   // 15
