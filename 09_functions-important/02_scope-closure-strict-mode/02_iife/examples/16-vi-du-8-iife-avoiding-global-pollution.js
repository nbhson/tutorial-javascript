// Script 1 — library A
(function(global) {
  global.LibA = {
    name: "Library A",
    version: "1.0"
  };
})(window || global);

// Script 2 — library B
(function(global) {
  global.LibB = {
    name: "Library B",
    version: "2.0"
  };
})(window || global);

// Global scope chỉ có LibA và LibB — không có biến rogue
console.log(LibA.name); // "Library A"
console.log(LibB.name); // "Library B"
