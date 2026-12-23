let globalVar = "global";

function outer() {
  let outerVar = "outer";
  if (true) {
    let blockVar = "block"; // block-scoped, not accessible outside
    function inner() {
      let innerVar = "inner";
      // Scope chain: inner → if-block → outer → global
      console.log(innerVar, blockVar, outerVar, globalVar);
    }
    inner();
  }
  // console.log(blockVar); // ReferenceError — block-scoped
}
outer(); // "inner" "block" "outer" "global"
