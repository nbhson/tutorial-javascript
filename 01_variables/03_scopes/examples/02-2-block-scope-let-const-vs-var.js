{
  let blockScoped = 18;          // block-scoped — chỉ trong {}
  const alsoBlocked = "ES6";     // block-scoped
  var functionScoped = 100;      // var: function-scoped, THOÁT khỏi block!
}
console.log(blockScoped);         // ❌ ReferenceError
console.log(alsoBlocked);         // ❌ ReferenceError
console.log(functionScoped);      // 100 — var thoát block!
