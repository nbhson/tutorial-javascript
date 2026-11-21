setTimeout(() => console.log("timeout"), 500);
// Callback KHÔNG chắc chạy đúng 500ms — chỉ là minimum
// Nếu stack bận, callback chờ đến khi stack trống
