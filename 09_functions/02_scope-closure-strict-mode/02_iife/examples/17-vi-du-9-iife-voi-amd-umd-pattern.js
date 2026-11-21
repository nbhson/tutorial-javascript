// UMD — Universal Module Definition
(function(root, factory) {
  if (typeof define === "function" && define.amd) {
    // AMD (RequireJS)
    define([], factory);
  } else if (typeof module === "object" && module.exports) {
    // CommonJS (Node.js)
    module.exports = factory();
  } else {
    // Browser global
    root.myModule = factory();
  }
})(typeof self !== "undefined" ? self : this, function() {
  // Module implementation
  function privateFn() { return "private"; }
  return {
    publicFn() { return privateFn(); }
  };
});
