console.log("1. bắt đầu");

setTimeout(() => console.log("3. timer xong (bất đồng bộ)"), 0);

console.log("2. chạy tiếp ngay — không bị chặn");

// Kết quả in ra: 1. bắt đầu → 2. chạy tiếp → 3. timer xong
// Dù timeout = 0, nó vẫn chạy SAU các câu lệnh đồng bộ
// Vì setTimeout callback đẩy vào macrotask queue, chỉ chạy khi call stack rỗng
