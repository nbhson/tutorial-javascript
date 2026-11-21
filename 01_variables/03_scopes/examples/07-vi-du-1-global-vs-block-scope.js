var message = "Học về scope"; // GLOBAL — tồn tại suốt vòng đời page

{
  let age = 18;               // BLOCK — let: chỉ trong {}, var thì thoát ra ngoài
  console.log(age);           // 18 ✓
}
// console.log(age);          // ❌ ReferenceError: age is not defined (với let)

var escaped = "I escaped!";   // var thoát block
console.log(escaped);         // "I escaped!"
