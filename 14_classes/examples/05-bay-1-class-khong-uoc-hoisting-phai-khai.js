const obj = new MyClass(); // ❌ ReferenceError
class MyClass {} // ✅ khai báo sau

// So với function declaration:
const obj2 = new MyFunc(); // ✅ works (hoisting)
function MyFunc() {}
