{
  console.log(x);       // ❌ ReferenceError — TDZ
  let x = "xxx";        // khai báo trong block
}
// console.log(x);      // ❌ ReferenceError — x không tồn tại ngoài block

// So sánh var trong cùng block:
{
  console.log(y);       // undefined — var hoisted về undefined
  var y = 10;
}
console.log(y);          // 10 — var thoát khỏi block!
