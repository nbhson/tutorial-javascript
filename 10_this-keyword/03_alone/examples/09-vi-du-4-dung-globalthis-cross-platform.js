// Cách an toàn nhất để truy cập global
const globalObj = globalThis;
console.log(globalObj === window); // true trong browser
console.log(typeof globalObj.fetch); // "function" — có fetch API
