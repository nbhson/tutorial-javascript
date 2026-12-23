const promise = new Promise((resolve, reject) => {
  // executor chạy ngay lập tức
  if (success) {
    resolve(value);    // chuyển sang fulfilled
  } else {
    reject(error);     // chuyển sang rejected
  }
});
