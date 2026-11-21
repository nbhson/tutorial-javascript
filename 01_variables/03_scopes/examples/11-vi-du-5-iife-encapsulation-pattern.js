// Immediately Invoked Function Expression — tạo private scope
const module = (function () {
  let privateVar = "secret"; // không thể truy cập từ bên ngoài

  function privateMethod() {
    return privateVar;
  }

  return {
    // Chỉ expose những gì cần
    getPrivate: privateMethod,
    publicVar: "public",
  };
})();

console.log(module.publicVar);   // "public"
console.log(module.getPrivate()); // "secret"
// console.log(module.privateVar); // ❌ undefined — private scope
// console.log(module.privateMethod()); // ❌ undefined
