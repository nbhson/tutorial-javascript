const arr = [1, 2, 3];
const obj = { prefix: "[", logAll() { arr.forEach(function(n) { console.log(this.prefix + n); }); } };
obj.logAll();  // undefined1, undefined2... — forEach callback là default binding
