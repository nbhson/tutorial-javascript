// Mỗi object đều kế thừa từ Object.prototype
const obj = {};
console.log(obj.toString);        // function toString() { [native code] }
console.log(obj.hasOwnProperty);  // function hasOwnProperty() { ... }
// Những method này không định nghĩa trên obj — ta lấy từ prototype chain
