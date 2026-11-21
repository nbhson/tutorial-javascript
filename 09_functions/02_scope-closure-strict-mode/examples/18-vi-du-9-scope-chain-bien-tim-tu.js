let globalVar = "global";

function outer() {
  let outerVar = "outer";
  function inner() {
    let innerVar = "inner";
    console.log(globalVar, outerVar, innerVar);
    // scope chain: inner → outer → global
  }
  inner();
}
outer(); // "global" "outer" "inner"

// Inner KHÔNG thể nhìn thấy biến của outer caller's scope
// Chỉ có thể nhìn thấy: own scope → parent scope → ... → global
