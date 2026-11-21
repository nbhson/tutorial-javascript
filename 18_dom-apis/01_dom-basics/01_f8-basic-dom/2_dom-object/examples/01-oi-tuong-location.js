// document.location là object có nhiều property
console.log(document.location.href);      // URL đầy đủ
console.log(document.location.pathname);  // path: "/about"
console.log(document.location.search);    // query: "?q=js"
console.log(document.location.hash);      // hash: "#section"
console.log(document.location.hostname);  // hostname: "example.com"

// Redirect — gán href
document.location.href = "https://example.com";
// Hoặc ngắn gọn:
location.assign("https://example.com");
// Hoặc replace (không lưu history):
location.replace("https://example.com");
