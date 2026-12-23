// Tạo promise từ giá trị
Promise.resolve(42);        // fulfilled với 42
Promise.reject("error");    // rejected với "error"

// Tất cả phải thành công
Promise.all([p1, p2, p3])
  .then(([v1, v2, v3]) => ...)
  .catch(err => ...);       // fail nếu ANY reject

// Race — ai nhanh hơn thắng
Promise.race([p1, p2, p3])
  .then(first => ...)      // giá trị của promise settle đầu
  .catch(err => ...);      // reject nếu first là reject

// All settled — biết kết quả từng cái
Promise.allSettled([p1, p2])
  .then(results =>          // [{status:"fulfilled",value:...}, ...]
    results.forEach(r => ...)
  );

// Any — fulfilled đầu tiên
Promise.any([p1, p2, p3])
  .then(first => ...)       // value của fulfilled đầu
  .catch(err => ...);       // AggregateError nếu ALL reject
