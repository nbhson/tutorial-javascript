function logger() {
  var name = "Son";              // function-scoped
  let age = 20;                  // block-scoped (trong function body)
}
logger();
// console.log(name);             // ❌ ReferenceError
// console.log(age);              // ❌ ReferenceError
