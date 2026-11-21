// JS không có named parameters — giả lập qua object
function connect({ host = "localhost", port = 3000, protocol = "http" } = {}) {
  return `${protocol}://${host}:${port}`;
}
console.log(connect());                        // "http://localhost:3000"
console.log(connect({ port: 8080 }));          // "http://localhost:8080"
console.log(connect({ host: "api.example.com", port: 443, protocol: "https" }));
// "https://api.example.com:443"
