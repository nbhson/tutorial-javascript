// Cùng shape → cùng hidden class → fast access
function Idol(firstName, lastName) {
  this.firstName = firstName;  // offset 0
  this.lastName  = lastName;   // offset 1
}
const a = new Idol('Takizawa', 'Laura');
const b = new Idol('Ivana', 'Baquero');
// a và b share hidden class → property access qua fixed offset

// Khác shape → khác hidden class → slower (cache miss)
const p1 = new Idol('Carol');
p1.city = 'Hanoi';   // thêm property thứ 3 → hidden class mới
const p2 = new Idol('Dave');
p2.city = 'HCMC';    // cùng property order → cùng hidden class mới ✅
const p3 = new Idol('Eve');
p3.age = 25;         // property thứ 3 khác tên → hidden class branch ❌
