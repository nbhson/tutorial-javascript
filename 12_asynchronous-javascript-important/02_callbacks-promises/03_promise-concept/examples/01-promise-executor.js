const promise = new Promise((resolve, reject) => {
  // executor chạy đồng bộ ngay lập tức
  doAsyncWork((err, result) => {
    if (err) reject(err);
    else resolve(result);
  });
});
