xhr.onerror = function() {
  // Chỉ chạy khi network down, CORS blocked, aborted
  // KHÔNG chạy khi server trả 404/500!
};
