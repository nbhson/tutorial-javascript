let a = { name: "Mercedes" };
let b = a;       // cả hai trỏ CÙNG MỘT object trong heap
a.name = "BMW";
console.log(b);  // { name: "BMW" } — b cũng đổi theo!
console.log(b === a); // true — cùng tham chiếu (cùng địa chỉ)
