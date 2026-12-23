// ── ES5: var có function scope, hoisted về undefined ──
function testVar() {
  if (true) {
    var x = 10;
  }
  console.log(x); // 10 — var thoát khỏi if block!
}
testVar();

// ── ES6: let có block scope, TDZ ──
function testLet() {
  if (true) {
    let y = 10;
  }
  // console.log(y); // ReferenceError: y is not defined
}
testLet();

// ── ES6: const không gán lại được ──
const CONST_VAL = 100;
// CONST_VAL = 200; // TypeError: Assignment to constant variable
