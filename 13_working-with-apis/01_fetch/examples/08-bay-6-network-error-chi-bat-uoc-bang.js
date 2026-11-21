fetch("https://offline.example.com")
  .catch(err => console.error("Network error:", err)); 
// Chỉ chạy khi truly network failure, KHÔNG chạy với 404
