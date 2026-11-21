// Nếu server không set Access-Control-Allow-Origin header
fetch("https://other-domain.com/api")
  .catch(err => console.error("CORS error:", err));
