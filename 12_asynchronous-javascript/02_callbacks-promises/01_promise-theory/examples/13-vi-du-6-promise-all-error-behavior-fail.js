const p1 = Promise.resolve(1);
const p2 = Promise.reject("error");
const p3 = Promise.resolve(3);

// Promise.all: fail fast — 1 promise reject là reject ngay, bỏ qua các promise khác
Promise.all([p1, p2, p3])
  .then(values => console.log(values))  // không chạy
  .catch(err => console.log(err));      // "error" — fail fast

// Promise.allSettled: chờ TẤT CẢ settle, không bao giờ reject
// → dùng khi muốn biết cái nào thành công, cái nào thất bại
Promise.allSettled([p1, p2, p3])
  .then(results => {
    results.forEach((r, i) => {
      if (r.status === "fulfilled") {
        console.log(`Promise ${i + 1}: OK`, r.value);
      } else {
        console.log(`Promise ${i + 1}: LỖI`, r.reason);
      }
    });
  });
// Kết quả:
// Promise 1: OK 1
// Promise 2: LỖI "error"
// Promise 3: OK 3
