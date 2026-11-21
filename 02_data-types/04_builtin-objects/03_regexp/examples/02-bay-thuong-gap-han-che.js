// Bẫy 1: lastIndex stateful
const re = /hello/g;
console.log(re.test("say hello"));   // true, lastIndex = 4
console.log(re.test("say hello"));   // false — từ vị trí 4 trở đi không có "hello"
console.log(re.lastIndex);           // 0 (reset sau match fail)

// Giải pháp: dùng str.match() thay vì re.test() lặp lại
console.log("say hello".match(/hello/g)); // ["hello"]

// Bẫy 3: ReDoS nguy hiểm
const bad = /(a+)+b/;
bad.test("a".repeat(30) + "b"); // có thể treo browser
