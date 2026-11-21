function a() { b(); }
function b() { c(); }
function c() { console.trace(); } // in ra stack trace
a();
