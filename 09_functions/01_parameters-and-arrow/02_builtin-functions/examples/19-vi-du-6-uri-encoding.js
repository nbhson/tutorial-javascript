// encodeURI — encode toàn bộ URL (không encode special chars như : / ? & =)
const url = "https://example.com/search?q=hello world&lang=vi";
console.log(encodeURI(url));
// "https://example.com/search?q=hello%20world&lang=vi"

// encodeURIComponent — encode ALL special chars (dùng cho query value)
console.log(encodeURIComponent("hello world")); // "hello%20world"
console.log(encodeURIComponent("a=b&c=d"));     // "a%3Db%26c%3Dd"

// Decode
console.log(decodeURI("https://example.com/search?q=hello%20world"));
// "https://example.com/search?q=hello world"
console.log(decodeURIComponent("hello%20world")); // "hello world"
