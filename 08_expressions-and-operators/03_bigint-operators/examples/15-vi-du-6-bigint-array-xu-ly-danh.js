const largeIds = [
  BigInt("9007199254740991"),
  BigInt("9007199254740992"),
  BigInt("9007199254740993"),
];

// Tìm ID lớn nhất
const maxId = largeIds.reduce((a, b) => (a > b ? a : b));
console.log(maxId); // 9007199254740993n

// Lọc ID > threshold
const threshold = BigInt("9007199254740992");
const filtered = largeIds.filter(id => id > threshold);
console.log(filtered); // [9007199254740993n]
