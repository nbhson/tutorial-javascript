setTimeout(() => console.log("timeout"), 0);
Promise.resolve().then(() => console.log("promise"));
// promise chạy trước timeout, dù setTimeout khai báo trước
