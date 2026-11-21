fetch(url)            // → Promise<Response>
  .then((res) => res.json()) // parse thân dữ liệu (cũng là promise)
  .then((data) => ...)       // dùng dữ liệu
  .catch((err) => ...);      // bắt lỗi mạng
