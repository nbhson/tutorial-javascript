const myInfo = { name: "Sơn Nguyễn", age: 18, address: "An Giang" };

// Lấy keys trước
const arrKeys = Object.keys(myInfo); // ["name", "age", "address"]
for (const iterator of arrKeys) {
  console.log(myInfo[iterator]); // Sơn Nguyễn / 18 / An Giang
}

// Hoặc lấy values trực tiếp
const arrValue = Object.values(myInfo); // ["Sơn Nguyễn", 18, "An Giang"]
for (const iterator of arrValue) {
  console.log(iterator);
}
