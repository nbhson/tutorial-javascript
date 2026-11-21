// ✅ TỐT: cùng shape → cùng hidden class → truy cập nhanh
function Idol(firstName, lastName) {
  this.firstName = firstName;   // tạo hidden class mới, offset 0
  this.lastName  = lastName;    // tạo hidden class mới, offset 1
}
const a = new Idol('Takizawa', 'Laura');
const b = new Idol('Ivana', 'Baquero');
// a và b cùng shape → chia sẻ hidden class
// IC nhảy thẳng tới offset → fast property access
console.log(a.firstName); // fast
console.log(b.lastName);  // fast
