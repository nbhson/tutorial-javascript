promise
  .then(onFulfilled)      // chạy khi fulfilled
  .then(onFulfilled2)     // tiếp nối chain
  .catch(onRejected)      // bắt lỗi từ any previous step
  .finally(onSettled);    // luôn chạy, bất kể fulfilled/rejected
