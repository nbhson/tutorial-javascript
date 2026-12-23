document.getElementById("btn").addEventListener("click", async () => {
  console.log("Button clicked!"); // chạy ngay
  const data = await fetch("/api/data"); // không chặn button khác
  console.log("Data loaded:", await data.json());
});
// User vẫn có thể click button khác trong lúc chờ fetch
