// Chạy sau 1 giây
const timerId = setTimeout(() => {
  console.log("setTimeout fired!");
}, 1000);

// Hủy trước khi chạy
// clearTimeout(timerId);

// setTimeout không chính xác — có thể chậm hơn ms quy định
setTimeout(() => console.log("delayed"), 0); // có thể chạy sau 10-50ms
