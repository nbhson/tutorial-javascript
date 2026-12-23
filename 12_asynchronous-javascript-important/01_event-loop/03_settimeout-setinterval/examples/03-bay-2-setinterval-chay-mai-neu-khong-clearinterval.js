const id = setInterval(() => console.log("tick"), 1000);
// Phải gọi clearInterval(id) khi không cần nữa
// Nếu quên: tốn CPU, memory leak, UI lag
