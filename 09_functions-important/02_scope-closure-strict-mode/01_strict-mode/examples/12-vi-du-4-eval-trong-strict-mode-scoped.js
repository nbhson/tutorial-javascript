"use strict";
function testEval() {
  eval("var x = 10;");
  // Trong strict mode, eval tạo variable scoped TO eval, not outer
  try {
    console.log(x); // ReferenceError: x is not defined
  } catch (e) {
    console.log("eval variable not accessible:", e.message);
  }
}
testEval();

// Non-strict: eval creates variable in outer scope
function nonStrictEval() {
  eval("var y = 20;");
  console.log(y); // 20 — accessible in outer scope
}
nonStrictEval();
