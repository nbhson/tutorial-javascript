// ❌ LEAK — quên clear
const id = setInterval(() => tick(), 1000);
// Component unmount → interval chạy mãi

// ✅ FIX — lưu id và clear khi unmount
const id = setInterval(() => tick(), 1000);
function cleanup() {
  clearInterval(id);
}
// Gọi cleanup() khi component unmount
