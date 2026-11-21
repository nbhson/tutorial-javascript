xhr.onload = function() {
  // CHẠY ngay cả khi status 404!
  if (xhr.status >= 200 && xhr.status < 300) {
    console.log("Success:", xhr.responseText);
  } else {
    console.error("HTTP error:", xhr.status);
  }
};
