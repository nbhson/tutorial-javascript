const customObj = { [Symbol.toStringTag]: "MyType" };
console.log(Object.prototype.toString.call(customObj));
// "[object MyType]" — thay vì "[object Object]"
