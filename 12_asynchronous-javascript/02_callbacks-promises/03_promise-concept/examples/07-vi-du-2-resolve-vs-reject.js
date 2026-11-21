var promise = new Promise((resolve, reject) => {
  // pending nếu không gọi gì
  reject("404"); // → rejected, .catch chạy
});

promise
  .then(function (result) {
    console.log("Success", result);   // chỉ chạy nếu resolve()
  })
  .catch(function (error) {
    console.log("Fail", error);       // → Fail 404
  })
  .finally(function () {
    console.log("Done");              // luôn chạy
  });
