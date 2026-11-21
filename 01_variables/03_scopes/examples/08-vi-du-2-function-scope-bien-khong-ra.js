function local() {
  var name = "Son";           // FUNCTION scope — không lộ ra ngoài được
  let inner = "also private"; // block scope — càng không ra ngoài
  return name;
}
console.log(local());         // "Son"
// console.log(name);         // ❌ ReferenceError
// console.log(inner);        // ❌ ReferenceError
