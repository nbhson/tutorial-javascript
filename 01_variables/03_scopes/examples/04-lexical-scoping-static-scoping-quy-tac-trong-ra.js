const myName = "Sơn Nguyễn";     // global scope
function logger2() {
  const age = 20;                // function scope
  console.log(myName);           // ✅ Sơn Nguyễn — đọc từ outer scope
  console.log(age);              // ✅ 20 — đọc từ own scope
}
logger2();
