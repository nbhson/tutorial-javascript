// Bất đồng bộ: fetch không chặn, kết quả đến sau
console.log("Fetching...");
fetch("https://jsonplaceholder.typicode.com/posts/1")
  .then((res) => res.json())
  .then((post) => console.log("Title:", post.title))
  .catch((err) => console.error("Error:", err));
console.log("Request sent, continuing...");
// Output: Fetching... → Request sent, continuing... → Title: ...
// Promise là microtask → chạy sau sync code, trước macrotask
