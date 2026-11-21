console.log("1. bắt đầu");
setTimeout(() => console.log("3. timer xong (bất đồng bộ)"), 0);
console.log("2. chạy tiếp ngay — không bị chặn");
// Kết quả: 1. bắt đầu → 2. chạy tiếp → 3. timer xong
