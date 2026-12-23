async function getData() {
  return "hello";
}
const result = getData();
console.log(result); // Promise { 'hello' } — không phải "hello"!
// Phải await hoặc .then() mới lấy được value
