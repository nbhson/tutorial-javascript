const re = /ab+c/g;

console.log(re.test("abbbc"));          // true — có khớp không
console.log(re.lastIndex);              // 5 — vị trí kết thúc match cuối

console.log("abc".match(re));           // ["abc"] — mảng các match
console.log("abbbcabc".match(/ab+c/g)); // ["abbbc", "abc"] — all matches

// search — trả về index hoặc -1
console.log("Hello world".search(/world/));     // 6
console.log("Hello world".search(/xyz/));       // -1

// replace
console.log("a2 b4 c8".replace(/[a-z]/g, "X")); // "X2 X4 X8" — thay tất cả letter
console.log("Jan,Feb,Mar".replace(/,/g, "\n")); // đổi dấu phẩy thành newline
