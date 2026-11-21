// var: function-scoped — thoát khỏi if
if (true) {
  var legacy = 10;
}
console.log(legacy);        // 10 — var thoát khỏi if!

// let: block-scoped — chỉ trong if
if (true) {
  let modern = 20;
}
// console.log(modern);     // ❌ ReferenceError: modern is not defined

// let trong for loop — mỗi iteration có binding riêng
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 10);
}
// In: 0, 1, 2 — đúng! (var would print 3, 3, 3 do closure over same var)
