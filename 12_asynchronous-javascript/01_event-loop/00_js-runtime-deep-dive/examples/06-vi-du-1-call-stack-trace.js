function a() { b(); }
function b() { c(); }
function c() { console.log("deep"); }

a();
// Stack: a → b → c → (return c) → (return b) → (return a)
