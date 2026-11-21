// Global non-strict
let globalVar = "outside";

function mixedScope() {
  "use strict"; // chỉ áp dụng trong hàm này
  console.log(this); // undefined — strict inside function
  globalVar = "modified"; // vẫn có thể access global (strict không cấm)
}
mixedScope();
console.log(globalVar); // "modified" — global access vẫn allowed
