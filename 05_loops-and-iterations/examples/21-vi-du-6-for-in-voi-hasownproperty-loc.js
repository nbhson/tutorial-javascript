const hero = { name: "Sơn", power: "code" };
// Thêm thuộc tính prototype — for...in sẽ thấy nếu không lọc
Array.prototype.fake = "x";
for (const key in hero) {
  if (hero.hasOwnProperty(key)) { // chỉ lấy thuộc tính trực tiếp
    console.log(key, hero[key]); // name Sơn / power code
  }
}
