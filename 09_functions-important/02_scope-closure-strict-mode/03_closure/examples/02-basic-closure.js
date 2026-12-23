function outer(outerVar) {
  return function(innerVar) {
    // closure: inner function remembers outerVar
    return `${outerVar} ${innerVar}`;
  };
}
const greet = outer("Xin chào");
console.log(greet("Sơn")); // "Xin chào Sơn"
// outerVar = "Xin chào" được closure giữ lại
