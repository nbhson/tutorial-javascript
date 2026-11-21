if (!String.prototype.includes) {
  String.prototype.includes = function (search, start = 0) {
    return this.indexOf(search, start) !== -1;
  };
}

console.log("hello".includes("ll")); // true
console.log("hello".includes("xyz")); // false
