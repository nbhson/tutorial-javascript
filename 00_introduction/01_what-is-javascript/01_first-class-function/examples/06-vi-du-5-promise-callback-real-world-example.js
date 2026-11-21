// setTimeout nhận callback, gọi sau 1 giây
setTimeout(() => {
  console.log("Chạy sau 1 giây");
}, 1000);

// Promise .then() nhận callback khi resolve
Promise.resolve("Dữ liệu đã sẵn sàng")
  .then((dữLiệu) => {
    console.log(dữLiệu);             // "Dữ liệu đã sẵn sàng"
    return dữLiệu.toUpperCase();
  })
  .then((result) => {
    console.log(result);             // "DỮ LIỆU ĐÃ SẴN SÀNG"
  });
