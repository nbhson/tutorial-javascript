// Parentheses wrap
(function() {
  console.log("IIFE runs immediately");
})();

// Arrow IIFE
(() => {
  console.log("Arrow IIFE");
})();

// Newton's binomial (alternative wrapping)
!function() { console.log("Exclamation IIFE"); }();
+function() { console.log("Plus IIFE"); }();
-function() { console.log("Minus IIFE"); }();
~function() { console.log("Tilde IIFE"); }();
