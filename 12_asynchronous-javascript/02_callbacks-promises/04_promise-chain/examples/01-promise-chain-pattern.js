promise
  .then(result1 => {
    // xử lý result1
    return nextPromise; // hoặc value
  })
  .then(result2 => {
    // result2 = resolved value of nextPromise
    return value;
  })
  .then(result3 => {
    // result3 = value from previous .then
  })
  .catch(error => {
    // bắt lỗi từ ANY previous step
  })
  .finally(() => {
    // cleanup, luôn chạy
  });
