// IIFE tạo sandbox — cách thức hoạt động của một số JS sandbox tools
const sandbox = (function() {
  const dangerous = {
    eval: eval,
    Function: Function,
    process: process // Node.js
  };

  return function(code) {
    // In real sandbox, you'd restrict access to dangerous globals
    // Here we just demonstrate the pattern
    try {
      return new Function(
        "console",
        `"use strict"; return (${code});`
      )(console);
    } catch (e) {
      return { error: e.message };
    }
  };
})();

console.log(sandbox("2 + 2")); // 4
console.log(sandbox("window.location")); // error (no window in Function scope)
