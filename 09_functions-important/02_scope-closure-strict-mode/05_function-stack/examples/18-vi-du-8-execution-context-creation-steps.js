// Mỗi function call tạo 2 giai đoạn:
// 1. Creation phase: tạo variable object, scope chain, this binding
// 2. Execution phase: chạy code, push/pop call stack

function example(x) {
  var y = x + 2;
  return y;
}
example(3);
// Creation: [executionContext { variables: {x:3, y:undefined}, scopeChain: [...], this: global }]
// Execution: y = 3 + 2 = 5, return 5
// Stack: [example] → pop after return
