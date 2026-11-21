// Same-origin: cookie gửi tự động
fetch("/api/data");

// Cross-origin: phải chỉ định
fetch("https://api.example.com/data", {
  credentials: "include" // send cookies
});
