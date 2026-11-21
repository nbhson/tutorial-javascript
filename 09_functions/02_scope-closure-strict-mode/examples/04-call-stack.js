function a() { b(); }
function b() { c(); }
function c() { console.trace(); }
a();
// Call stack: a → b → c (push), c → b → a (pop)
