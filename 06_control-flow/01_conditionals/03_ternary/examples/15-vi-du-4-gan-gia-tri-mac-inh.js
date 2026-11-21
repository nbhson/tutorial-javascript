const username = "";
const displayName = username ? username : "Ẩn danh";
console.log(displayName); // "Ẩn danh" — username rỗng là falsy

const username2 = "Sơn";
const displayName2 = username2 ? username2 : "Ẩn danh";
console.log(displayName2); // "Sơn"
