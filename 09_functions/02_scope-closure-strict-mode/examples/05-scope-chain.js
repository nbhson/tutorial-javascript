let globalVar = "global";
function outer() {
  let outerVar = "outer";
  function inner() {
    console.log(globalVar, outerVar); // tìm qua scope chain
  }
  inner();
}
outer(); // "global" "outer"
