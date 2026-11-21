// Đồng bộ fetch (nếu có) sẽ đóng băng browser
const data = syncFetch("/api"); // ❌ blocking — browser đơ cho đến khi xong
console.log(data); // chỉ chạy sau khi fetch xong
// Trong browser thật: không có sync fetch, nhưng sync XHR thì có
