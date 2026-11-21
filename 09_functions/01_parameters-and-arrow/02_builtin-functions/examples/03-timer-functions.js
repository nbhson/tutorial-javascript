// setTimeout — chạy 1 lần sau ms milliseconds
const timerId = setTimeout(() => console.log("hi"), 1000);
clearTimeout(timerId); // hủy trước khi chạy

// setInterval — chạy lặp lại mỗi ms milliseconds
const intervalId = setInterval(() => console.log("tick"), 1000);
clearInterval(intervalId); // hủy
