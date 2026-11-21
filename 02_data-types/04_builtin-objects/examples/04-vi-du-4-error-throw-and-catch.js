// Different error types
try {
  throw new TypeError("bad type");
} catch (e) {
  console.log(e.name);      // "TypeError" — error type name
  console.log(e.message);   // "bad type" — custom message
  console.log(e.stack);     // stack trace — where error occurred
}

// Error types and when they occur
try { null.x; } catch (e) { console.log(e.name); }       // TypeError

try { undefinedVar; } catch (e) { console.log(e.name); }  // ReferenceError

try { eval("return;"); } catch (e) { console.log(e.name); } // SyntaxError (in some contexts)

try { new Array(1e10); } catch (e) { console.log(e.name); } // RangeError

// Check error type with instanceof
try {
  null.x;
} catch (e) {
  console.log(e instanceof TypeError); // true
}
