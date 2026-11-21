// Tạo infinite microtask loop
Promise.resolve().then(() => {
  queueMicrotask(() => { /* lại enqueue thêm */ });
});
//Macrotask tasks bị delay vô hạn
