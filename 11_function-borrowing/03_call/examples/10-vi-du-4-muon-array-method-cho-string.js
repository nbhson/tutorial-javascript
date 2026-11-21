const str = "hello";
// String có length và numeric index → array-like
const chars = Array.prototype.slice.call(str);
console.log(chars); // ["h", "e", "l", "l", "o"]

const reversed = Array.prototype.reverse.call(chars);
console.log(reversed.join("")); // "olleh"
