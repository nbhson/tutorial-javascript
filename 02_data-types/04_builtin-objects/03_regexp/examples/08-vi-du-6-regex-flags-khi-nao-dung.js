const poem = "Hello\nWorld\nhello\nWORLD";

// i — ignore case
console.log(/hello/.test(poem));           // false (vì "Hello" viết hoa H)
console.log(/hello/i.test(poem));          // true
console.log(poem.match(/hello/gi));        // ["Hello", "hello"]

// m — multiline: ^ và $ khớp từng dòng
console.log(/^Hello/.test(poem));          // true
console.log(/^hello/m.test(poem));         // false
console.log(/^hello/mi.test(poem));        // true (cả Hello và hello)
console.log(poem.match(/^wo/iim));         // ["World", "hello"] — per-line match

// y — sticky: chỉ khớp tại lastIndex
const stickyRe = /abc/y;
console.log(stickyRe.test("xabc"));        // false (bắt đầu tại index 0, không có abc)
stickyRe.lastIndex = 1;
console.log(stickyRe.test("xabc"));        // true (bắt đầu tại index 1)
