const myInfo = {
  name: "Sơn Nguyễn",
  age: 18,
  address: "An Giang"
};
for (const key in myInfo) {
  // key lần lượt là "name", "age", "address"
  console.log(myInfo[key]); // Sơn Nguyễn / 18 / An Giang
}

// Duyệt mảng — key là index dạng chuỗi
const language = ["HTML", "CSS", "JS", "PHP", "LARAVEL"];
for (const key in language) {
  console.log(language[key]); // HTML / CSS / JS / PHP / LARAVEL
}
