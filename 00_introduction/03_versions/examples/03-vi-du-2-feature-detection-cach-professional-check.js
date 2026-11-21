// Kiểm tra thủ công tính năng có tồn tại
const features = {
  optionalChaining: typeof Symbol !== "undefined" && "optionalChaining" in {},
  arrayFlat: "flat" in Array.prototype,
  promiseAllSettled: "allSettled" in Promise,
  globalThis: typeof globalThis !== "undefined",
  atMethod: "at" in Array.prototype,
};

console.log(features);
// {
//   arrayFlat: true,
//   promiseAllSettled: true,
//   globalThis: true,
//   atMethod: true,
//   ...
// }

// fallback nếu không có
const safeFlat = features.arrayFlat
  ? (arr) => arr.flat()
  : (arr) => arr.reduce((acc, val) => acc.concat(Array.isArray(val) ? val : [val]), []);
