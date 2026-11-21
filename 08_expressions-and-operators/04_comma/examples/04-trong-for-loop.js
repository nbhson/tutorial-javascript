// Khởi tạo nhiều biến
for (let i = 0, j = arr.length - 1; i < j; i++, j--) {
  // i tăng từ đầu, j giảm từ cuối — chạy ngược chiều nhau
  console.log(arr[i], arr[j]);
}

// Bước nhảy nhiều biến
for (let i = 0; i < 10; process(i), i++) {
  // process(i) chạy mỗi iter, sau đó i++
}
